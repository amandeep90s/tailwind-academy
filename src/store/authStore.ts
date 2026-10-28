import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/constants/app';
import { authService } from '@/services/authService';
import type { Credentials, RegisterPayload, User } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  login: (credentials: Credentials) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<User, 'name' | 'email' | 'bio'>>) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      async login(credentials) {
        const session = await authService.login(credentials);
        set({ user: session.user, token: session.token });
      },
      async register(payload) {
        const session = await authService.register(payload);
        set({ user: session.user, token: session.token });
      },
      logout() {
        set({ user: null, token: null });
      },
      async updateProfile(patch) {
        const current = get().user;
        if (!current) return;
        const user = await authService.updateProfile(current.id, patch);
        set({ user });
      },
    }),
    {
      name: STORAGE_KEYS.auth,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ user, token }) => ({ user, token }),
    },
  ),
);

export const selectIsAuthenticated = (s: AuthState) => Boolean(s.user && s.token);
export const getCurrentUserId = () => useAuthStore.getState().user?.id ?? 'guest';
