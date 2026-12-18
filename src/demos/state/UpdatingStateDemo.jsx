import { useState } from 'react'

export default function UpdatingStateDemo() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  // ❌ All three lines read the SAME "count" from this render (say 0),
  // so they all say "set it to 0 + 1". Result: +1, not +3.
  function addThreeWrong() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
  }

  // ✅ The updater function receives the LATEST pending value each time.
  function addThreeRight() {
    setCount((previous) => previous + 1)
    setCount((previous) => previous + 1)
    setCount((previous) => previous + 1)
  }

  // State is a snapshot: setting it does not change the variable right away.
  function showSnapshot() {
    setCount(count + 1)
    setMessage(`Right after setCount(count + 1), count is still ${count}`)
  }

  return (
    <div className="stack">
      <div className="big-number">{count}</div>
      <div className="row">
        <button className="btn btn-danger" onClick={addThreeWrong}>+3 (wrong way)</button>
        <button className="btn btn-primary" onClick={addThreeRight}>+3 (updater function)</button>
      </div>
      <div className="row">
        <button className="btn" onClick={showSnapshot}>+1 and read count</button>
        <button className="btn" onClick={() => setCount(0)}>Reset</button>
      </div>
      {message && <p className="box">{message}</p>}
    </div>
  )
}
