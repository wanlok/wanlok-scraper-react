import { useEffect, useState } from "react";
import type { Task } from "../types";
import { api } from "../utils/api";
import { isOffline, setOffline } from "../utils/offlineMode";

const TIMEOUT = 5000;

interface UseTasks {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  // Asks the server for the tasks again. Turns offline mode off if it answers, and on if it doesn't.
  reload: () => Promise<boolean>;
}

export const useTasks = (): UseTasks => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(!isOffline());
  const [error, setError] = useState<string | null>(null);

  const load = async (signal?: AbortSignal): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      setTasks(
        await api.get<Task[]>("/api/tasks", { signal, timeout: TIMEOUT }),
      );
      setOffline(false);
      setLoading(false);
      return true;
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") {
        return false;
      }
      setTasks([]);
      setError(e instanceof Error ? e.message : String(e));
      setLoading(false);
      return false;
    }
  };

  useEffect(() => {
    if (isOffline()) {
      return;
    }
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, []);

  const reload = () => {
    return load();
  };

  return { tasks, loading, error, reload };
};
