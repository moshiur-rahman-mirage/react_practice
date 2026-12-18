import { Component, useState } from 'react'

// Wraps every live demo so that:
//  - "Reset" remounts the demo (all its state starts fresh)
//  - a crash inside one demo never breaks the rest of the app
export default function DemoFrame({ children }) {
  const [resetCount, setResetCount] = useState(0)

  return (
    <div className="demo-frame">
      <div className="demo-frame-bar">
        <span>Live demo</span>
        <button className="btn btn-small" onClick={() => setResetCount((count) => count + 1)}>
          ↺ Reset demo
        </button>
      </div>
      <div className="demo-frame-body">
        {/* Changing the key makes React throw away the old tree and mount a new one */}
        <DemoErrorBoundary key={resetCount} onReset={() => setResetCount((count) => count + 1)}>
          {children}
        </DemoErrorBoundary>
      </div>
    </div>
  )
}

// Error boundaries must be class components (there is no hook for this yet).
class DemoErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="demo-crash">
          <strong>This demo crashed (and only this demo).</strong>
          <pre>{this.state.error.message}</pre>
          <button className="btn" onClick={this.props.onReset}>
            Reset demo
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
