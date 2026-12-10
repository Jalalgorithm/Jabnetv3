import { AppProviders } from '@/providers/AppProviders';
import { AppRouter } from '@/routes';

export const App = () => (
  <AppProviders>
    <AppRouter />
  </AppProviders>
);
