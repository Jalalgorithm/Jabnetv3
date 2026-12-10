/** Full-screen spinner used as the Suspense fallback for lazy routes. */
export const Loading = () => (
  <div className="grid min-h-screen place-items-center" role="status" aria-live="polite">
    <span className="size-10 animate-spin rounded-full border-4 border-brand-tint border-t-brand-blue" />
    <span className="sr-only">Loading…</span>
  </div>
);
