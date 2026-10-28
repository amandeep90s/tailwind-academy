import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/constants/app';
import type { Snippet } from '@/types';
import { createId } from '@/utils/id';

interface SnippetState {
  snippets: Snippet[];
  saveSnippet: (title: string, code: string) => Snippet;
  deleteSnippet: (id: string) => void;
}

export const MAX_SNIPPETS = 50;

export const useSnippetStore = create<SnippetState>()(
  persist(
    (set) => ({
      snippets: [],
      saveSnippet(title, code) {
        const snippet: Snippet = {
          id: createId('snip'),
          title: title.trim() || 'Untitled snippet',
          code,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ snippets: [snippet, ...s.snippets].slice(0, MAX_SNIPPETS) }));
        return snippet;
      },
      deleteSnippet: (id) => set((s) => ({ snippets: s.snippets.filter((sn) => sn.id !== id) })),
    }),
    { name: STORAGE_KEYS.snippets },
  ),
);
