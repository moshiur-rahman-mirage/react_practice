import { useCounter } from './useCounter.js'

// Two components that look and behave differently, but share the same counting logic.

function LikeButton() {
  const { count, increment } = useCounter()
  return (
    <button className="btn btn-large" onClick={increment}>
      ❤️ {count} likes
    </button>
  )
}

function QuantityPicker() {
  const { count, increment, decrement, reset, isAtMin, isAtMax } = useCounter({ initial: 1, min: 1, max: 5 })
  return (
    <div className="box stack">
      <span>Quantity (1–5)</span>
      <div className="row">
        <button className="btn" onClick={decrement} disabled={isAtMin}>−</button>
        <strong style={{ minWidth: 24, textAlign: 'center' }}>{count}</strong>
        <button className="btn" onClick={increment} disabled={isAtMax}>+</button>
        <button className="btn btn-small" onClick={reset}>reset</button>
      </div>
    </div>
  )
}

export default function SharingLogicDemo() {
  return (
    <div className="stack" style={{ alignItems: 'start' }}>
      <LikeButton />
      <QuantityPicker />
    </div>
  )
}
