import { useState } from 'react'

// A component is a JavaScript function that returns UI.
// Its name MUST start with a capital letter: <Greeting />, not <greeting />.
function Greeting() {
  return <p className="box">Hello! I am a Greeting component.</p>
}

// Components can be reused as many times as you like.
export default function ComponentsDemo() {
  // (useState is covered later — here it only counts how many Greetings to show)
  const [count, setCount] = useState(1)

  return (
    <div className="stack">
      <div className="row">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
          Add a Greeting
        </button>
        <button className="btn" onClick={() => setCount(1)}>
          Reset
        </button>
      </div>

      {/* Static use: one tag = one instance of the component */}
      <Greeting />

      {/* The same component, reused (count - 1) more times */}
      {Array.from({ length: count - 1 }, (_, index) => (
        <Greeting key={index} />
      ))}
    </div>
  )
}
