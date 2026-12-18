import { memo, useCallback, useState } from 'react'

// A helper so we can SEE when a component re-renders
function timeNow() {
  return new Date().toISOString().slice(11, 23) // "HH:MM:SS.mmm"
}

// memo() = "skip re-rendering me if my props are the same as last time"
const AlertButton = memo(function AlertButton({ label, onClick }) {
  return (
    <div className="box stack">
      <button className="btn" onClick={onClick}>{label}</button>
      <span className="muted">Rendered at {timeNow()}</span>
    </div>
  )
})

export default function UseCallbackDemo() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  // ❌ A brand-new function on every render, so memo sees "new prop" every time
  const handleClickPlain = () => setMessage('Plain function clicked')

  // ✅ The SAME function is reused between renders (until its dependencies change)
  const handleClickMemoized = useCallback(() => setMessage('useCallback function clicked'), [])

  return (
    <div className="stack">
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
        Re-render parent (count: {count})
      </button>
      <div className="grid-2">
        <AlertButton label="❌ Plain function" onClick={handleClickPlain} />
        <AlertButton label="✅ useCallback" onClick={handleClickMemoized} />
      </div>
      {message && <p className="box">{message}</p>}
    </div>
  )
}
