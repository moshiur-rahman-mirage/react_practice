import { useEffect, useRef, useState } from 'react'

export default function DependencyArrayDemo() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
  const logRef = useRef(null)

  // Note: we write the log straight into the DOM (through a ref) instead of using state.
  // Why? Setting state from the "no array" effect would cause a re-render, which runs
  // the effect again, which sets state again... an infinite loop!
  function log(message) {
    const line = document.createElement('div')
    line.textContent = `${new Date().toLocaleTimeString()}  ${message}`
    logRef.current.prepend(line)
  }

  // 1. No dependency array → runs after EVERY render
  useEffect(() => {
    log('no array  → ran (every render)')
  })

  // 2. Empty array → runs only once, after the first render (mount)
  useEffect(() => {
    log('[]        → ran (mount only)')
  }, [])

  // 3. [count] → runs on mount and whenever count changes
  useEffect(() => {
    log(`[count]   → ran (count is ${count})`)
  }, [count])

  return (
    <div className="stack">
      <div className="row">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>count + 1 ({count})</button>
        <button className="btn" onClick={() => (logRef.current.innerHTML = '')}>Clear log</button>
      </div>
      <input
        className="input"
        placeholder="Type here (changes text, not count)"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="log" ref={logRef} />
    </div>
  )
}
