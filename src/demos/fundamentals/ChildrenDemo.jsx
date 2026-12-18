import { useState } from 'react'

// "children" is a special prop: whatever you put BETWEEN the tags.
// <Panel title="Hi">  ...this is children...  </Panel>
function Panel({ title, children }) {
  return (
    <div className="box">
      <h4>{title}</h4>
      {children}
    </div>
  )
}

// A reusable wrapper: it decides the look, the parent decides the content.
const alertColors = { info: '#3b5bdb', success: '#2b8a3e', danger: '#d6336c' }

function Alert({ type, children }) {
  return (
    <div className="box" style={{ borderLeft: `5px solid ${alertColors[type]}` }}>
      {children}
    </div>
  )
}

export default function ChildrenDemo() {
  const [type, setType] = useState('info')

  return (
    <div className="stack">
      <div className="row">
        {Object.keys(alertColors).map((alertType) => (
          <button key={alertType} className="btn" onClick={() => setType(alertType)}>
            {alertType}
          </button>
        ))}
      </div>

      {/* The same Alert can wrap any content */}
      <Alert type={type}>
        <strong>{type.toUpperCase()}:</strong> this text is the children of Alert.
      </Alert>

      <Panel title="A panel with a list">
        <ul>
          <li>Children can be text,</li>
          <li>elements,</li>
          <li>or other components.</li>
        </ul>
      </Panel>

      <Panel title="A panel with a button">
        <button className="btn btn-primary" onClick={() => setType('success')}>
          Make the alert green
        </button>
      </Panel>
    </div>
  )
}
