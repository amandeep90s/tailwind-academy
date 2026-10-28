import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { SkipLink } from '@/components/layout/SkipLink';
import { Toaster } from '@/components/ui/toaster';
import { useApplyTheme } from '@/hooks/useTheme';
import { usePreferencesStore } from '@/store/preferencesStore';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 60_000 },
    },
  });
}

function ThemeSync() {
  useApplyTheme();
  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient);
  const reduceMotion = usePreferencesStore((s) => s.reduceMotion);

  return (
    <QueryClientProvider client={queryClient}>
      {/* "user" honours the OS setting; the in-app preference can force reduced motion. */}
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
        <ThemeSync />
        <SkipLink />
        {children}
        <Toaster />
      </MotionConfig>
    </QueryClientProvider>
  );
}
