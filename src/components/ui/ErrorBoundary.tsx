"use client";
import { Component, type ErrorInfo, type ReactNode } from "react";
type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Component loading error:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          className="rounded-xl border border-red-200 bg-white p-8 text-center dark:border-red-900 dark:bg-zinc-950"
        >
          <h2 className="text-lg font-semibold">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            We couldn't load this component. Please try again.
          </p>

          <button
            type="button"
            onClick={this.handleReload}
            className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Reload page
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
