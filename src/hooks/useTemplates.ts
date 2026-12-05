import { useState } from "react";
import type { TaskFields } from "../types";

interface UseTemplates {
  templates: TaskFields[];
  add: (template: TaskFields) => void;
  remove: (index: number) => void;
}

const KEY = "templates";

const load = (): TaskFields[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value)
      ? (value as TaskFields[]).map((template) => ({
          ...template,
          skipPage1: template.skipPage1 ?? "yes",
        }))
      : [];
  } catch {
    return [];
  }
};

const store = (templates: TaskFields[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(templates));
  } catch {
    // Storage is blocked or full. The templates still work until the page is closed.
  }
};

// A template is a task form kept in this browser, named after its task. It lives in localStorage
// and is never sent to the phone.
export const useTemplates = (): UseTemplates => {
  const [templates, setTemplates] = useState<TaskFields[]>(load);

  const update = (next: TaskFields[]) => {
    setTemplates(next);
    store(next);
  };

  const add = (template: TaskFields) => {
    update([...templates, template]);
  };

  const remove = (index: number) => {
    update(templates.filter((_, i) => i !== index));
  };

  return { templates, add, remove };
};
