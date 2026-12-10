import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

/** Catches render errors so a single broken section never blanks the whole site. */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled UI error', error, info.componentStack);
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div role="alert" className="grid min-h-screen place-items-center bg-brand-pale p-6 text-center">
          <div>
            <h1 className="text-2xl font-extrabold text-brand-navy">Something went wrong.</h1>
            <p className="mt-2 text-brand-muted">Please refresh the page.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-brand-blue px-5 py-3 text-sm font-bold text-white"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
