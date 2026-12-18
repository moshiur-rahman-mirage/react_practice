import { useState } from 'react'

// Pattern 1: if/else with an early return
function Status({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <p>Please log in.</p>
  }
  return <p className="success-text">Welcome back!</p>
}

export default function ConditionalRenderingDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [unread, setUnread] = useState(0)

  return (
    <div className="stack">
      <div className="box stack">
        <Status isLoggedIn={isLoggedIn} />

        {/* Pattern 2: ternary  condition ? A : B */}
        <button className="btn btn-primary" onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Log out' : 'Log in'}
        </button>
      </div>

      <div className="box stack">
        <div className="row">
          <button className="btn" onClick={() => setUnread(unread + 1)}>+1 message</button>
          <button className="btn" onClick={() => setUnread(0)}>Read all (set to 0)</button>
        </div>

        {/* Pattern 3: && — "if true, show this; otherwise show nothing" */}
        <div className="box-good box">
          Correct: {unread > 0 && <span>You have {unread} unread messages</span>}
        </div>

        {/* Trap! When unread is 0, "0 && ..." evaluates to 0, and React renders the 0 */}
        <div className="box-bad box">
          Buggy: {unread && <span>You have {unread} unread messages</span>}
        </div>
      </div>
    </div>
  )
}
