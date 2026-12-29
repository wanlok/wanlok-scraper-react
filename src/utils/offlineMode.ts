import { useSyncExternalStore } from "react";

const KEY = "offline";
const listeners = new Set<() => void>();

const load = (): boolean => {
  try {
    return sessionStorage.getItem(KEY) === "true";
  } catch {
    return false;
  }
};

let offline = load();

export const isOffline = (): boolean => {
  return offline;
};

export const setOffline = (value: boolean) => {
  if (value === offline) {
    return;
  }
  offline = value;
  try {
    sessionStorage.setItem(KEY, String(value));
  } catch {
    // Storage is blocked. The flag still works until the page is closed.
  }
  listeners.forEach((listener) => {
    listener();
  });
};

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useOfflineMode = (): boolean => {
  return useSyncExternalStore(subscribe, isOffline);
};
