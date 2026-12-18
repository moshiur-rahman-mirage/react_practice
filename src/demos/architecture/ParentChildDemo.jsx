import { useState } from 'react'

// The two directions of communication:
//   Parent → Child : pass DATA as props
//   Child → Parent : the parent passes a FUNCTION as a prop; the child calls it

function Child({ messageFromParent, onSendToParent }) {
  const [draft, setDraft] = useState('')

  function handleSend() {
    onSendToParent(draft) // "calling up" to the parent
    setDraft('')
  }

  return (
    <div className="box stack">
      <h4>Child</h4>
      <p>
        Parent says: <strong>{messageFromParent || '…'}</strong>
      </p>
      <div className="row">
        <input className="input" value={draft} placeholder="Reply to parent" onChange={(event) => setDraft(event.target.value)} />
        <button className="btn" onClick={handleSend}>Send up ↑</button>
      </div>
    </div>
  )
}

export default function ParentChildDemo() {
  const [messageToChild, setMessageToChild] = useState('Hello child!')
  const [messageFromChild, setMessageFromChild] = useState('')

  return (
    <div className="box stack" style={{ borderWidth: 2 }}>
      <h4>Parent</h4>
      <input
        className="input"
        value={messageToChild}
        placeholder="Message to child"
        onChange={(event) => setMessageToChild(event.target.value)}
      />
      <p>
        Child replied: <strong>{messageFromChild || '…'}</strong>
      </p>

      {/* ↓ data down        ↓ function down (so the child can send data up) */}
      <Child messageFromParent={messageToChild} onSendToParent={setMessageFromChild} />
    </div>
  )
}
