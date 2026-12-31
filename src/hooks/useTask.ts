import { useEffect, useState } from "react";
import { fieldsFromTask, toTaskInput } from "../taskFields";
import type { Snapshot, Task, TaskFields, TaskInput } from "../types";
import { api } from "../utils/api";

interface UseTask {
  task: Task | null;
  loading: boolean;
  error: string | null;
  // POST /api/tasks, or PUT /api/tasks/{id} when the hook has an id.
  // Returns the saved task, or null if it failed (see `saveError`).
  save: (input: TaskInput) => Promise<Task | null>;
  saving: boolean;
  saveError: string | null;
  // DELETE /api/tasks/{id}. Returns true if the task was deleted (see `removeError`).
  remove: () => Promise<boolean>;
  removing: boolean;
  removeError: string | null;
  // What the task form holds. It starts from the loaded task (or empty for a new one) and is kept
  // here so it survives while the form is not shown.
  fields: TaskFields;
  setFields: (fields: TaskFields) => void;
  // POST /api/run. The server waits for the run, which can take minutes, and answers with the result.
  // It always runs what `fields` holds now, saved or not. A saved task is sent with its id, so the
  // snapshot is also saved under it (the task itself is not changed). A new task saves nothing, and
  // the snapshot is only returned. Null means it failed (see `runError`).
  run: () => Promise<Snapshot | null>;
  running: boolean;
  runError: string | null;
}

// With an id, loads that task (GET /api/tasks/{id}, ignoring its snapshots) so it can be edited.
// Without one, there is nothing to load and `save` adds a new task.
export const useTask = (id?: string, initialFields?: TaskFields): UseTask => {
  const [task, setTask] = useState<Task | null>(null);
  const [fields, setFields] = useState<TaskFields>(
    initialFields ?? fieldsFromTask(),
  );
  const [loading, setLoading] = useState(id !== undefined);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [removing, setRemoving] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const running = starting || (task?.running ?? false);

  const refresh = async () => {
    if (id === undefined) {
      return;
    }
    try {
      setTask(await api.get<Task>(`/api/tasks/${encodeURIComponent(id)}`));
    } catch {
      // Try again on the next tick.
    }
  };

  useEffect(() => {
    if (!task?.running) {
      return;
    }
    const timer = setInterval(refresh, 2000);
    return () => clearInterval(timer);
  }, [id, task?.running]);

  useEffect(() => {
    if (id === undefined) {
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    api
      .get<Task>(`/api/tasks/${encodeURIComponent(id)}`, {
        signal: controller.signal,
      })
      .then((data) => {
        setTask(data);
        setFields(fieldsFromTask(data));
        setLoading(false);
      })
      .catch((e: Error & { status?: number }) => {
        if (e.name === "AbortError") {
          return;
        }
        setError(e.status === 404 ? "Task not found" : e.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  const save = async (input: TaskInput): Promise<Task | null> => {
    setSaving(true);
    setSaveError(null);
    try {
      if (id === undefined) {
        return await api.post<Task>("/api/tasks", input);
      }
      return await api.put<Task>(`/api/tasks/${encodeURIComponent(id)}`, input);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : String(e));
      return null;
    } finally {
      setSaving(false);
    }
  };

  const remove = async (): Promise<boolean> => {
    if (id === undefined) {
      return false;
    }
    setRemoving(true);
    setRemoveError(null);
    try {
      await api.delete(`/api/tasks/${encodeURIComponent(id)}`);
      return true;
    } catch (e) {
      setRemoveError(e instanceof Error ? e.message : String(e));
      return false;
    } finally {
      setRemoving(false);
    }
  };

  const run = async (): Promise<Snapshot | null> => {
    setStarting(true);
    setRunError(null);
    try {
      const body: TaskInput & { id?: string } = toTaskInput(fields);
      if (task !== null) {
        body.id = task.id;
      }
      return await api.post<Snapshot>("/api/run", body);
    } catch (e) {
      setRunError(e instanceof Error ? e.message : String(e));
      return null;
    } finally {
      await refresh();
      setStarting(false);
    }
  };

  return {
    task,
    loading,
    error,
    fields,
    setFields,
    save,
    saving,
    saveError,
    remove,
    removing,
    removeError,
    run,
    running,
    runError,
  };
};
