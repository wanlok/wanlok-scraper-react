import { useState } from "react";
import type { TaskFields } from "../types";

export interface LocalTask {
  id: string;
  fields: TaskFields;
}

interface UseLocalTasks {
  localTasks: LocalTask[];
  save: (fields: TaskFields, id?: string) => string;
  remove: (id: string) => void;
}

const KEY = "tasks";

const load = (): LocalTask[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? (value as LocalTask[]) : [];
  } catch {
    return [];
  }
};

const store = (localTasks: LocalTask[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(localTasks));
  } catch {
    // Storage is blocked or full. The tasks still work until the page is closed.
  }
};

// A random v4 UUID like the phone's. crypto.randomUUID needs a secure page, and the phone serves
// this page over plain http, so it is built from getRandomValues, which works there.
const newId = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => {
    return byte.toString(16).padStart(2, "0");
  }).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
};

export const useLocalTasks = (): UseLocalTasks => {
  const [localTasks, setLocalTasks] = useState<LocalTask[]>(load);

  const update = (next: LocalTask[]) => {
    setLocalTasks(next);
    store(next);
  };

  const save = (fields: TaskFields, id?: string): string => {
    if (id === undefined) {
      const localTask = { id: newId(), fields };
      update([...localTasks, localTask]);
      return localTask.id;
    }
    update(
      localTasks.map((localTask) => {
        return localTask.id === id ? { id, fields } : localTask;
      }),
    );
    return id;
  };

  const remove = (id: string) => {
    update(
      localTasks.filter((localTask) => {
        return localTask.id !== id;
      }),
    );
  };

  return { localTasks, save, remove };
};
