import { useState } from 'react'

export default function UseStateDemo() {
  // useState(0) returns [currentValue, functionToChangeIt]. 0 is the starting value.
  const [count, setCount] = useState(0)

  return (
    <div className="stack" style={{ alignItems: 'center' }}>
      <div className="big-number">{count}</div>

      <div className="row">
        <button className="btn" onClick={() => setCount(count - 1)}>− Subtract</button>
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>+ Add</button>
        <button className="btn" onClick={() => setCount(0)}>Reset</button>
      </div>

      <p className="muted">{count === 0 ? 'Back at the start.' : `You are ${Math.abs(count)} away from zero.`}</p>
    </div>
  )
}
