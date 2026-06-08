import { Component } from 'react';
import type { ReactNode } from 'react';

type BuilderErrorBoundaryProps = {
  children: ReactNode;
  onRetry?: () => void;
};

type BuilderErrorBoundaryState = {
  hasError: boolean;
};

export class BuilderErrorBoundary extends Component<
  BuilderErrorBoundaryProps,
  BuilderErrorBoundaryState
> {
  state: BuilderErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="panel" aria-labelledby="builder-error-title">
          <h2 id="builder-error-title">Recipe builder unavailable</h2>
          <p className="error" role="alert">
            The recipe builder cannot be loaded right now. Try again in a moment.
          </p>
          <div className="actions-row">
            <button
              type="button"
              className="primary"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onRetry?.();
              }}
            >
              Retry
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
