import { Component } from "react"
import type { ErrorInfo, ReactNode } from "react"

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    document.documentElement.classList.remove("loading")
    console.error(error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto max-w-2xl p-8 font-sans">
          <h1 className="text-2xl font-medium">Something went wrong</h1>
          <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {this.state.error.message}
          </p>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary