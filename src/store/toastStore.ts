import { create } from 'zustand';
import { createId } from '@/utils/id';

export type ToastTone = 'default' | 'success' | 'achievement' | 'error';

export interface Toast {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
}

interface ToastState {
  toasts: Toast[];
  push: (toast: Omit<Toast, 'id' | 'tone'> & { tone?: ToastTone }) => string;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastState>()((set) => ({
  toasts: [],
  push(toast) {
    const id = createId('toast');
    const next: Toast = { tone: 'default', ...toast, id };
    set((s) => ({ toasts: [...s.toasts, next].slice(-4) }));
    return id;
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

/** Imperative helper usable outside React (e.g. inside other stores). */
export const toast = (t: Parameters<ToastState['push']>[0]) => useToastStore.getState().push(t);
