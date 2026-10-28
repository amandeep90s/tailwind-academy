import { RouterProvider } from 'react-router';
import { router } from '@/routes/router';
import { AppProviders } from './providers';

export default function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}
