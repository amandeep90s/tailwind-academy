import { ApiError, createHttpClient } from './httpClient';

/** Read-only repository contract. Swap implementations without touching UI code (DIP). */
export interface Repository<T extends { id: string }> {
  list(): Promise<T[]>;
  get(id: string): Promise<T>;
}

const API_URL = import.meta.env.VITE_API_URL as string | undefined;
const MOCK_LATENCY_MS = import.meta.env.MODE === 'test' ? 0 : 250;

export const http = API_URL ? createHttpClient({ baseUrl: API_URL }) : null;

export const delay = (ms = MOCK_LATENCY_MS) =>
  ms > 0 ? new Promise<void>((resolve) => setTimeout(resolve, ms)) : Promise.resolve();

function createMockRepository<T extends { id: string }>(name: string, seed: T[]): Repository<T> {
  return {
    async list() {
      await delay();
      return seed;
    },
    async get(id) {
      await delay();
      const item = seed.find((entry) => entry.id === id);
      if (!item) throw new ApiError(`${name} “${id}” not found`, 404);
      return item;
    },
  };
}

function createHttpRepository<T extends { id: string }>(resource: string): Repository<T> {
  const client = http!;
  return {
    list: () => client.get<T[]>(`/${resource}`),
    get: (id) => client.get<T>(`/${resource}/${encodeURIComponent(id)}`),
  };
}

/** Uses the REST API when VITE_API_URL is set, otherwise the bundled mock data. */
export function createRepository<T extends { id: string }>(
  resource: string,
  seed: T[],
): Repository<T> {
  return http ? createHttpRepository<T>(resource) : createMockRepository<T>(resource, seed);
}
