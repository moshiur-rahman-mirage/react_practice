import { useState } from 'react'

const MAX_LENGTH = 20

export default function ControlledDemo() {
  // React state is the "single source of truth" for the input's value
  const [username, setUsername] = useState('')

  function handleChange(event) {
    // We decide what gets stored: lowercase, no spaces, max 20 characters
    const cleaned = event.target.value.toLowerCase().replace(/\s/g, '').slice(0, MAX_LENGTH)
    setUsername(cleaned)
  }

  return (
    <div className="stack">
      <label className="field">
        Choose a username
        {/* value comes FROM state, onChange sends changes TO state */}
        <input className="input" value={username} onChange={handleChange} placeholder="Try typing Spaces and CAPITALS" />
      </label>

      <p className="muted">
        {username.length}/{MAX_LENGTH} characters
      </p>
      <p className="box">
        Your profile URL: <strong>example.com/@{username || '…'}</strong>
      </p>

      <button className="btn" onClick={() => setUsername('')}>Clear (set state to "")</button>
    </div>
  )
}
