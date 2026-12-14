import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering issue.' };
  }

  componentDidCatch() {
    // Prevent unhandled crash screen
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="min-h-[40dvh] flex flex-col items-center justify-center p-6 text-center rounded-3xl bg-white border border-slate-200 shadow-sm m-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center mb-3">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Something went wrong
          </h2>
          <p className="text-sm text-slate-600 mb-4 max-w-xs">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Recover View
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
