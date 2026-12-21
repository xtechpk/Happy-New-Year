import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application rendering failed:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-screen">
          <div className="glass-panel">
            <p className="eyebrow">OH NO!</p>
            <h1>Kuch ghalat ho gaya</h1>
            <p>Page ko refresh karein. Aap ki wishes yahin mehfooz rahengi.</p>
            <button className="button button-primary" onClick={() => window.location.reload()}>
              Refresh karein
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
