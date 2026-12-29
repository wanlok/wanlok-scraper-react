import { setOffline } from "./offlineMode";

interface ApiOptions {
  signal?: AbortSignal;
}

const httpError = (status: number, message: string): Error => {
  return Object.assign(new Error(message), { status });
};

const request = async <T>(
  method: string,
  path: string,
  body?: unknown,
  options?: ApiOptions,
): Promise<T> => {
  let response: Response | undefined;
  try {
    response = await fetch(path, {
      method,
      headers:
        body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: options?.signal,
    });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError") {
      throw e;
    }
  }

  // The dev proxy answers 503 when it can't reach the phone. The phone's own API never does.
  if (response === undefined || response.status === 503) {
    setOffline(true);
    throw new Error("Server offline");
  }

  if (!response.ok) {
    const data = await response.json().catch(() => {
      return null;
    });
    throw httpError(response.status, data?.error ?? `HTTP ${response.status}`);
  }

  const text = await response.text();
  return (text === "" ? undefined : JSON.parse(text)) as T;
};

export const api = {
  get: <T>(path: string, options?: ApiOptions): Promise<T> => {
    return request<T>("GET", path, undefined, options);
  },
  post: <T>(path: string, body?: unknown, options?: ApiOptions): Promise<T> => {
    return request<T>("POST", path, body, options);
  },
  put: <T>(path: string, body?: unknown, options?: ApiOptions): Promise<T> => {
    return request<T>("PUT", path, body, options);
  },
  delete: <T>(path: string, options?: ApiOptions): Promise<T> => {
    return request<T>("DELETE", path, undefined, options);
  },
};
