import { useState } from 'react'

// ❌ A regular variable: it changes, but React doesn't know, so the screen never updates.
// (It's also reset to 0 every time the component function runs again.)
function RegularVariableCounter() {
  let count = 0

  function handleClick() {
    count = count + 1
    console.log('Regular variable is now', count)
  }

  return (
    <div className="box box-bad stack">
      <h4>Regular variable</h4>
      <div className="big-number">{count}</div>
      <button className="btn" onClick={handleClick}>+1</button>
      <p className="muted">Check the console: the value changes, the screen doesn't.</p>
    </div>
  )
}

// ✅ State: React remembers the value AND re-renders when you call setCount.
function StateCounter() {
  const [count, setCount] = useState(0)

  return (
    <div className="box box-good stack">
      <h4>useState</h4>
      <div className="big-number">{count}</div>
      <button className="btn" onClick={() => setCount(count + 1)}>+1</button>
      <p className="muted">setCount tells React: "re-render with the new value".</p>
    </div>
  )
}

export default function WhatIsStateDemo() {
  return (
    <div className="grid-2">
      <RegularVariableCounter />
      <StateCounter />
    </div>
  )
}
