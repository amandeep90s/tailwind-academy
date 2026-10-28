import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/constants/app';

interface PreferencesState {
  dailyGoalMinutes: number;
  editorFontSize: number;
  reduceMotion: boolean;
  setPreferences: (patch: Partial<Omit<PreferencesState, 'setPreferences'>>) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      dailyGoalMinutes: 20,
      editorFontSize: 14,
      reduceMotion: false,
      setPreferences: (patch) => set(patch),
    }),
    { name: STORAGE_KEYS.preferences },
  ),
);
