export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export interface HttpClientOptions {
  baseUrl: string;
  timeoutMs?: number;
  getToken?: () => string | null;
}

/** Minimal fetch wrapper: JSON, timeouts, auth header and typed errors. */
export function createHttpClient({ baseUrl, timeoutMs = 10_000, getToken }: HttpClientOptions) {
  async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const token = getToken?.();
    try {
      const res = await fetch(`${baseUrl}${path}`, {
        ...init,
        signal: init.signal ?? controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...init.headers,
        },
      });
      if (!res.ok) throw new ApiError(res.statusText || 'Request failed', res.status);
      return (await res.json()) as T;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new ApiError('Request timed out', 408);
      }
      throw new ApiError('Network error', 0);
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    get: <T>(path: string, init?: RequestInit) => request<T>(path, { ...init, method: 'GET' }),
    post: <T>(path: string, body: unknown) =>
      request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  };
}

export type HttpClient = ReturnType<typeof createHttpClient>;
