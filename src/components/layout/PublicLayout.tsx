import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { Spinner } from '@/components/ui/feedback';
import { RouteFocus } from './RouteFocus';

/** Layout for public pages (landing, auth). Pages render their own header/main. */
export function PublicLayout() {
  return (
    <>
      <RouteFocus />
      <Suspense fallback={<Spinner label="Loading page" />}>
        <Outlet />
      </Suspense>
    </>
  );
}
