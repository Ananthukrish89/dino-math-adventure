import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-dino-cream text-center p-8">
          <div className="text-8xl mb-4">🦕</div>
          <h1 className="text-3xl font-display text-dino-brown-dark mb-4">
            Oops! Something went wrong
          </h1>
          <p className="text-xl text-dino-brown mb-6">
            Don't worry, Rex is fixing it!
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false })
              window.location.hash = '#/menu'
            }}
            className="bg-dino-green text-white text-xl font-bold py-4 px-8 rounded-2xl shadow-lg active:scale-95 transition-transform"
          >
            Go Home
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
