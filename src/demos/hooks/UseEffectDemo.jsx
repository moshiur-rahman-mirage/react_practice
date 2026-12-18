import { useEffect, useState } from 'react'

// Example 1: keep the browser tab title in sync with a counter
function TitleCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const originalTitle = document.title
    document.title = `Clicked ${count} times`

    // Cleanup: runs before the next effect and when the component unmounts
    return () => {
      document.title = originalTitle
    }
  }, [count]) // Only re-run when count changes

  return (
    <div className="box stack">
      <h4>Document title</h4>
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      <p className="muted">Look at the browser tab title.</p>
    </div>
  )
}

// Example 2: a timer that MUST be cleaned up when it disappears
function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((previous) => previous + 1)
    }, 1000)

    // Without this, the interval would keep running forever after unmount
    return () => clearInterval(intervalId)
  }, []) // [] = start once, when the Timer appears

  return <p className="big-number">{seconds}s</p>
}

export default function UseEffectDemo() {
  const [showTimer, setShowTimer] = useState(true)

  return (
    <div className="stack">
      <TitleCounter />
      <div className="box stack">
        <h4>Timer with cleanup</h4>
        <button className="btn" onClick={() => setShowTimer(!showTimer)}>
          {showTimer ? 'Remove timer (unmount)' : 'Show timer (mount)'}
        </button>
        {showTimer && <Timer />}
      </div>
    </div>
  )
}
