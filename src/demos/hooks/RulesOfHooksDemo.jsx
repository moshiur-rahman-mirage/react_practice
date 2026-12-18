import { useState } from 'react'

// Rule 1: Only call hooks at the TOP LEVEL (never inside if, loops, or nested functions).
// Rule 2: Only call hooks from React components or custom hooks.
//
// React identifies each hook by its CALL ORDER: 1st useState, 2nd useState, ...
// If a hook is skipped on one render, the order shifts and React gets confused.

// ✅ Correct: both hooks are always called, in the same order
function GoodProfile() {
  const [showNickname, setShowNickname] = useState(false)
  const [nickname, setNickname] = useState('Ace')

  return (
    <div className="box box-good stack">
      <h4>✅ Hook at the top level</h4>
      <button className="btn" onClick={() => setShowNickname(!showNickname)}>Toggle nickname</button>
      {showNickname && <input className="input" value={nickname} onChange={(event) => setNickname(event.target.value)} />}
    </div>
  )
}

// ❌ Broken: the second useState only runs sometimes
function BadProfile() {
  const [showNickname, setShowNickname] = useState(false)

  if (showNickname) {
    // Hook inside a condition! On this render React sees 2 hooks; before, it saw 1.
    const [nickname] = useState('Ace')
    return <p>Nickname: {nickname}</p>
  }

  return (
    <div className="box box-bad stack">
      <h4>❌ Hook inside an if</h4>
      <button className="btn" onClick={() => setShowNickname(true)}>Toggle nickname (will crash)</button>
    </div>
  )
}

export default function RulesOfHooksDemo() {
  return (
    <div className="stack">
      <GoodProfile />
      <BadProfile />
    </div>
  )
}
