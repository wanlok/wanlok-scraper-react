import { setOffline } from "./offlineMode";

interface ApiOptions {
  signal?: AbortSignal;
  // Milliseconds before the request counts as offline. Leave it out to wait as long as the server takes.
  timeout?: number;
}

const signalFor = (options?: ApiOptions): AbortSignal | undefined => {
  const signals = [
    options?.signal,
    options?.timeout ? AbortSignal.timeout(options.timeout) : undefined,
  ].filter((signal): signal is AbortSignal => {
    return signal !== undefined;
  });
  return signals.length > 0 ? AbortSignal.any(signals) : undefined;
};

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
      signal: signalFor(options),
    });
  } catch (e) {
    // A timeout rejects with TimeoutError, so only an abort by the caller is passed on.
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
