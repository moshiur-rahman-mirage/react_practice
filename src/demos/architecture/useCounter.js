import { useState } from 'react'

// A custom hook in its own file: counting logic with optional limits.
// It knows nothing about how the counter LOOKS — that's up to each component.
export function useCounter({ initial = 0, min = -Infinity, max = Infinity } = {}) {
  const [count, setCount] = useState(initial)

  const increment = () => setCount((c) => Math.min(c + 1, max))
  const decrement = () => setCount((c) => Math.max(c - 1, min))
  const reset = () => setCount(initial)

  return { count, increment, decrement, reset, isAtMin: count <= min, isAtMax: count >= max }
}
