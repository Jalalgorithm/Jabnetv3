import { StrictMode, type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/shared';

/** Root-level providers. Add theme/analytics providers here as the site grows. */
export const AppProviders = ({ children }: { children: ReactNode }) => (
  <StrictMode>
    <ErrorBoundary>{children}</ErrorBoundary>
  </StrictMode>
);
