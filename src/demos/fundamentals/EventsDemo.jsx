import { useState } from 'react'

export default function EventsDemo() {
  const [lastEvent, setLastEvent] = useState('Nothing yet')
  const [color, setColor] = useState('gray')

  // 1. A named handler function (pass it, don't call it: onClick={handleClick})
  function handleClick() {
    setLastEvent('Button clicked')
  }

  // 2. The event object tells you what happened
  function handleKeyDown(event) {
    setLastEvent(`Key pressed: "${event.key}"`)
  }

  // 3. Stop the browser's default behavior (following a link here)
  function handleLinkClick(event) {
    event.preventDefault()
    setLastEvent('Link click blocked with preventDefault()')
  }

  return (
    <div className="stack">
      <p className="box">
        Last event: <strong>{lastEvent}</strong>
      </p>

      <button className="btn btn-primary" onClick={handleClick}>Click me</button>

      <input className="input" placeholder="Type here…" onKeyDown={handleKeyDown} />

      {/* 4. Passing an argument: wrap the call in an arrow function */}
      <div className="row">
        {['tomato', 'seagreen', 'royalblue'].map((c) => (
          <button key={c} className="btn" onClick={() => setColor(c)}>{c}</button>
        ))}
      </div>

      <div
        className="box"
        style={{ background: color, color: 'white', textAlign: 'center' }}
        onMouseEnter={() => setLastEvent('Mouse entered the box')}
        onMouseLeave={() => setLastEvent('Mouse left the box')}
      >
        Hover over me
      </div>

      <a href="https://react.dev" onClick={handleLinkClick}>This link will not navigate</a>
    </div>
  )
}
