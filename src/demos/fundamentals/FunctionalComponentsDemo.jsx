import { useState } from 'react'

// A functional component is a plain function:
//   input  = props (an object)
//   output = JSX (what to show)

// Style 1: a function declaration that reads from "props"
function RoleBadge(props) {
  return <span className="tag">{props.role}</span>
}

// Style 2: an arrow function with destructured props — exactly the same idea
const UserCard = ({ name, role }) => (
  <div className="box row">
    <strong>{name}</strong>
    <RoleBadge role={role} />
  </div>
)

const users = [
  { name: 'Grace', role: 'Admin' },
  { name: 'Linus', role: 'Editor' },
  { name: 'Margaret', role: 'Viewer' },
]

export default function FunctionalComponentsDemo() {
  const [index, setIndex] = useState(0)
  const user = users[index]

  function showNextUser() {
    setIndex((index + 1) % users.length)
  }

  // Same input (props) => same output (JSX). That's what makes components predictable.
  return (
    <div className="stack">
      <UserCard name={user.name} role={user.role} />
      <button className="btn btn-primary" onClick={showNextUser}>
        Show next user
      </button>
    </div>
  )
}
