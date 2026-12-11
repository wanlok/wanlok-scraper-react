import type { DataSelector, Task, TaskFields, TaskInput } from "./types";
import { parseObject } from "./utils/parseObject";

export const stringifySelector = (selector?: DataSelector): string => {
  if (selector === undefined) {
    return "";
  }
  return typeof selector === "string"
    ? selector
    : JSON.stringify(selector, null, 2);
};

export const fieldsFromTask = (task?: Task): TaskFields => {
  return {
    name: task?.name ?? "",
    url: task?.url ?? "",
    pageSelector: task?.page_selector ?? "",
    skipPage1: task?.skip_page_1 === false ? "no" : "yes",
    dataSelector: stringifySelector(task?.data_selector),
    scheduled: task === undefined || task.scheduled === false ? "no" : "yes",
  };
};

const parseDataSelector = (text: string): DataSelector => {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    return parseObject(trimmed, "Data selector") as DataSelector;
  }
  return trimmed;
};

// Throws an Error with a message for the user if the data selector is not valid JSON.
export const toTaskInput = (fields: TaskFields): TaskInput => {
  const input: TaskInput = {
    name: fields.name.trim(),
    url: fields.url.trim(),
    data_selector: parseDataSelector(fields.dataSelector),
    scheduled: fields.scheduled === "yes",
  };
  const pageSelector = fields.pageSelector.trim();
  if (pageSelector) {
    input.page_selector = pageSelector;
  }
  input.skip_page_1 = fields.skipPage1 === "yes";
  return input;
};
