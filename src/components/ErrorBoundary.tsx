import React from "react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught an error:", error, errorInfo);
    }
  }

  private handleReset = () => {
    this.props.onReset?.();
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-6 text-center transition-colors dark:border-red-500/30 dark:bg-red-950/20"
        >
          <p className="text-sm font-semibold text-red-900 dark:text-red-200">
            {this.props.fallbackTitle ??
              "Something went wrong loading this section."}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-3 cursor-pointer rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-800 transition hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none dark:border-red-500/30 dark:bg-red-500/20 dark:text-red-100 dark:hover:bg-red-500/30"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
