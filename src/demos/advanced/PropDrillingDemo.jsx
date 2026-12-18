import { useState } from 'react'

// "user" is needed only by UserMenu, at the bottom.
// But it must travel through Layout and Sidebar, which don't use it at all.
// That's prop drilling.

function Layout({ user }) {
  return (
    <Level name="Layout" note="receives user, only passes it down">
      <Sidebar user={user} />
    </Level>
  )
}

function Sidebar({ user }) {
  return (
    <Level name="Sidebar" note="receives user, only passes it down">
      <UserMenu user={user} />
    </Level>
  )
}

function UserMenu({ user }) {
  return (
    <Level name="UserMenu" note="finally USES user">
      <span className="tag">👤 {user.name}</span>
    </Level>
  )
}

// Just a box that shows the nesting
function Level({ name, note, children }) {
  return (
    <div className="box stack" style={{ background: 'transparent' }}>
      <span>
        <strong>{name}</strong> <span className="muted">— {note}</span>
      </span>
      {children}
    </div>
  )
}

export default function PropDrillingDemo() {
  const [user, setUser] = useState({ name: 'Ada' })

  return (
    <div className="stack">
      <input className="input" value={user.name} onChange={(event) => setUser({ name: event.target.value })} />
      <Level name="PropDrillingDemo" note="owns the user state">
        <Layout user={user} />
      </Level>
    </div>
  )
}
