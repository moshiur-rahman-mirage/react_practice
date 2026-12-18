import { Component, useState } from 'react'

// Error boundaries must be CLASS components — there is no hook for catching render errors.
// (In real projects, the small "react-error-boundary" package wraps this for you.)
class ErrorBoundary extends Component {
  state = { hasError: false }

  // Called when a child throws during rendering → switch to the fallback UI
  static getDerivedStateFromError() {
    return { hasError: true }
  }

  // Good place to send the error to a logging service
  componentDidCatch(error) {
    console.log('ErrorBoundary caught:', error.message)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="box box-bad stack">
          <span>💥 Something went wrong in this part of the page.</span>
          <button className="btn btn-small" onClick={() => this.setState({ hasError: false })}>Try again</button>
        </div>
      )
    }
    return this.props.children
  }
}

// A component with a bug: it throws when count reaches 3
function BuggyCounter() {
  const [count, setCount] = useState(0)
  if (count === 3) {
    throw new Error('Counter crashed at 3!')
  }
  return (
    <div className="box stack">
      <span>Count: {count} (crashes at 3)</span>
      <button className="btn" onClick={() => setCount(count + 1)}>+1</button>
    </div>
  )
}

export default function ErrorBoundaryDemo() {
  return (
    <div className="grid-2">
      {/* Each counter has its OWN boundary, so one crash doesn't take down the other */}
      <ErrorBoundary>
        <BuggyCounter />
      </ErrorBoundary>
      <ErrorBoundary>
        <BuggyCounter />
      </ErrorBoundary>
    </div>
  )
}
