import { useState } from 'react'

export default function JsxDemo() {
  const [name, setName] = useState('Ada')
  const isLongName = name.length > 5

  // JSX looks like HTML, but it is JavaScript.
  // A component must return ONE root element (here: the <div>).
  return (
    <div className="stack">
      <input className="input" value={name} onChange={(event) => setName(event.target.value)} />

      {/* Curly braces { } let you drop any JavaScript expression into JSX */}
      <h3>Hello, {name || 'stranger'}!</h3>
      <p>Your name has {name.length} letters.</p>
      <p>Math works too: 7 × 6 = {7 * 6}</p>

      {/* HTML "class" is "className" in JSX, and style takes an object */}
      <p className="tag" style={{ alignSelf: 'start', color: isLongName ? 'crimson' : 'seagreen' }}>
        {isLongName ? 'That is a long name' : 'That is a short name'}
      </p>

      {/* Every tag must be closed, even <br /> and <img /> */}
      <hr />
    </div>
  )
}
