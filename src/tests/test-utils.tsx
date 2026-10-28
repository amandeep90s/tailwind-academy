import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { useAuthStore } from '@/store/authStore';
import type { User } from '@/types';

export const testUser: User = {
  id: 'user-test',
  name: 'Test Learner',
  email: 'test@example.com',
  avatarColor: '#6366f1',
  createdAt: '2024-01-01T00:00:00.000Z',
};

export function signIn(user: User = testUser) {
  useAuthStore.setState({ user, token: 'test-token' });
}

export function createTestQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
}

/** Renders a component inside a memory router and fresh React Query client. */
export function renderWithProviders(
  ui: ReactElement,
  {
    route = '/',
    path = '/',
    routes = [],
    ...options
  }: { route?: string; path?: string; routes?: RouteObject[] } & RenderOptions = {},
) {
  const queryClient = createTestQueryClient();
  const router = createMemoryRouter([{ path, element: ui }, ...routes], {
    initialEntries: [route],
  });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return {
    router,
    queryClient,
    ...render(<RouterProvider router={router} />, { wrapper: Wrapper, ...options }),
  };
}
