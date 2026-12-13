import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#05060C] px-6 text-[#F1F5FA]">
          <div className="w-full max-w-md rounded-md border border-[#F2C86A]/40 bg-[#0A0E1F] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
            <h1 className="royal-gold-platinum-text font-serif text-2xl font-bold">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#C5D0E2]">
              We encountered a temporary issue while loading this page. Please refresh to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 cursor-pointer rounded-sm border border-[#F2C86A] bg-[#F2C86A] px-5 py-2.5 text-sm font-semibold text-[#05060C] transition-opacity duration-200 hover:opacity-90"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
