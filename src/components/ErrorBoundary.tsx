import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

// Catches render errors so one broken section never blanks the whole page.
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio section failed to render:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8" role="alert">
          <p className="text-lg font-semibold text-zinc-900 dark:text-white">Something went wrong loading this section.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-[#04120c] transition-colors hover:bg-emerald-400"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
