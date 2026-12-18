import { useRef, useState } from 'react'

// Use 1: get a direct handle on a DOM element
function FocusInput() {
  const inputRef = useRef(null) // inputRef.current will be the <input> element

  return (
    <div className="box stack">
      <h4>Focus an input</h4>
      <input ref={inputRef} className="input" placeholder="I will get focus" />
      <button className="btn btn-primary" onClick={() => inputRef.current.focus()}>Focus the input</button>
    </div>
  )
}

// Use 2: remember a value WITHOUT causing a re-render
function RefVersusState() {
  const clickRef = useRef(0)
  const [clickState, setClickState] = useState(0)

  return (
    <div className="box stack">
      <h4>Ref vs state</h4>
      <p>
        Ref clicks: <strong>{clickRef.current}</strong> · State clicks: <strong>{clickState}</strong>
      </p>
      <div className="row">
        <button className="btn" onClick={() => (clickRef.current = clickRef.current + 1)}>+1 ref</button>
        <button className="btn" onClick={() => setClickState(clickState + 1)}>+1 state</button>
      </div>
      <p className="muted">Changing the ref does not re-render. Its new value only shows up on the next render.</p>
    </div>
  )
}

export default function UseRefDemo() {
  return (
    <div className="stack">
      <FocusInput />
      <RefVersusState />
    </div>
  )
}
