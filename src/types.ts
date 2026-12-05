import type { CSSProperties } from "react";

// A style with states: `hover` is laid over `regular` while the mouse is over the element, and
// `disabled` while it is disabled (when there is no hover).
export interface WStyle {
  regular: CSSProperties;
  hover?: CSSProperties;
  disabled?: CSSProperties;
}

// A data selector is a CSS selector, or one container selector mapped to named field selectors.
export type DataSelector = string | Record<string, Record<string, string>>;

// The body of POST /api/tasks and PUT /api/tasks/{id}.
export interface TaskInput {
  name: string;
  url: string;
  page_selector?: Record<string, string>;
  skip_page_1?: boolean;
  data_selector: DataSelector;
  scheduled: boolean;
}

export interface Task extends TaskInput {
  // Newest first. Only present when the task is loaded by id.
  snapshots?: Snapshot[];
  // Only present when the task is loaded by id: whether a run is in progress now.
  running?: boolean;
  id: string;
}

export type YesNo = "yes" | "no";

// What the task form holds. The selectors are text: a page selector is a JSON object, or empty for
// none. A data selector is a plain CSS selector, or a JSON object when it starts with "{".
export interface TaskFields {
  name: string;
  url: string;
  pageSelector: string;
  skipPage1: YesNo;
  dataSelector: string;
  scheduled: YesNo;
}

// An item is the text of a match, or an object of named fields (null for a missing field).
export type ScrapedItem = string | Record<string, string | null>;

export interface Snapshot {
  date: string;
  status: string;
  data?: ScrapedItem[];
  error?: string;
}
