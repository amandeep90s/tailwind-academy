import { useEffect } from 'react';
import { DARK_QUERY, resolveTheme, useThemeStore } from '@/store/themeStore';
import type { ResolvedTheme } from '@/types';
import { useMediaQuery } from './useMediaQuery';

export function useResolvedTheme(): ResolvedTheme {
  const mode = useThemeStore((s) => s.mode);
  const prefersDark = useMediaQuery(DARK_QUERY);
  return resolveTheme(mode, prefersDark);
}

/** Syncs the resolved theme to the <html> element. Mount once at the app root. */
export function useApplyTheme(): void {
  const theme = useResolvedTheme();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  }, [theme]);
}
