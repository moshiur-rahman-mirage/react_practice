import { memo, useState } from 'react'

function timeNow() {
  return new Date().toISOString().slice(11, 23) // "HH:MM:SS.mmm" — shows when a render happened
}

function Greeting({ name }) {
  return (
    <div className="box">
      Hello, <strong>{name}</strong>
      <div className="muted">Rendered at {timeNow()}</div>
    </div>
  )
}

// Same component, wrapped in memo: it skips re-rendering if its props didn't change
const MemoGreeting = memo(Greeting)

export default function ReactMemoDemo() {
  const [name, setName] = useState('Ada')
  const [count, setCount] = useState(0)

  return (
    <div className="stack">
      <input className="input" value={name} onChange={(event) => setName(event.target.value)} />
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
        Unrelated counter: {count}
      </button>

      <div className="grid-2">
        <div>
          <strong>Normal</strong>
          <Greeting name={name} />
        </div>
        <div>
          <strong>memo()</strong>
          <MemoGreeting name={name} />
        </div>
      </div>
    </div>
  )
}
