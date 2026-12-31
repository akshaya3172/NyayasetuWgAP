import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'An unexpected rendering error occurred.' }
  }

  componentDidCatch(error, info) {
    // Keep error visible in dev console without silently leaving a blank page
    console.error('NyayaSetu ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
          <div className="card max-w-lg w-full p-8 text-center space-y-4 border-rose-200">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold text-navy-900">Something went wrong loading this page</h1>
            <p className="text-xs text-slate-600">{this.state.errorMessage}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, errorMessage: '' })
                  window.location.reload()
                }}
                className="btn-primary text-xs"
              >
                <RefreshCw className="h-4 w-4" /> Reload Page
              </button>
              <a
                href="/"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="btn-secondary text-xs"
              >
                <Home className="h-4 w-4" /> Go Home
              </a>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
