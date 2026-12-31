import {Component, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<
  {children: ReactNode},
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {hasError: false, message: ''};

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {hasError: true, message: error?.message || 'Unexpected rendering error'};
  }

  handleResetAndReload = () => {
    try {
      window.localStorage.removeItem('saffron_olive_bag_v1');
      window.localStorage.removeItem('saffron_olive_favorites_v1');
      window.localStorage.removeItem('saffron_olive_fulfillment_v1');
      window.localStorage.removeItem('saffron_olive_promo_v1');
      window.localStorage.removeItem('saffron_olive_reservation_v1');
    } catch {
      // Ignore storage access errors.
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-[#FBF9F5] px-6 text-[#1C1917]">
          <div className="max-w-md w-full rounded-lg border border-[#E7E5E4] bg-white p-8 text-center shadow-sm">
            <h1 className="font-serif text-3xl font-medium">Saffron &amp; Olive</h1>
            <p className="mt-3 text-sm text-[#57534E]">
              Something interrupted loading the page. Resetting saved browser data
              usually resolves it.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="h-10 rounded-md border border-[#E7E5E4] px-4 text-sm font-medium text-[#1C1917] hover:border-[#1C1917] cursor-pointer"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="h-10 rounded-md bg-[#3F6212] px-4 text-sm font-medium text-[#FBF9F5] hover:bg-[#365314] cursor-pointer"
              >
                Reset &amp; Open Site
              </button>
            </div>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
