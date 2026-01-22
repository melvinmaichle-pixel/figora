import { Component } from "react";
import { Link } from "react-router-dom";

/**
 * Error Boundary Component
 * Catches JavaScript errors anywhere in child component tree
 */
class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo });
        // Log error to monitoring service
        console.error("Error caught by boundary:", error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
                    <div className="text-center max-w-md">
                        <div className="mb-6">
                            <svg
                                className="w-20 h-20 mx-auto text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-ash-black mb-3">
                            Oops! Something went wrong
                        </h1>
                        <p className="text-dark-100 mb-6">
                            We're sorry for the inconvenience. Please try refreshing the page
                            or go back to the homepage.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={() => window.location.reload()}
                                className="btn-gradient py-3 px-6 rounded-full font-semibold text-white"
                            >
                                Refresh Page
                            </button>
                            <Link
                                to="/"
                                onClick={this.handleReset}
                                className="btn-gradient-outline py-3 px-6 rounded-full font-semibold"
                            >
                                Go to Homepage
                            </Link>
                        </div>
                        {process.env.NODE_ENV === "development" && this.state.error && (
                            <details className="mt-8 text-left bg-slate-100 p-4 rounded-lg">
                                <summary className="cursor-pointer text-sm font-medium text-ash-black">
                                    Error Details (Development Only)
                                </summary>
                                <pre className="mt-2 text-xs text-red-600 overflow-auto">
                                    {this.state.error.toString()}
                                    {this.state.errorInfo?.componentStack}
                                </pre>
                            </details>
                        )}
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
