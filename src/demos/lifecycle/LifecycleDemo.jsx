import { useEffect, useState } from 'react'

// The child reports its life events to the parent's log.
function Profile({ name, onLog }) {
  // MOUNT + UNMOUNT: empty array = run once after the component appears.
  // The returned cleanup runs once when it disappears.
  useEffect(() => {
    onLog('🟢 Profile mounted')
    return () => onLog('🔴 Profile unmounted')
  }, []) // (onLog is left out on purpose: it only appends to the log, so an old copy works fine)

  // UPDATE: runs after the first render and whenever "name" changes
  useEffect(() => {
    onLog(`🟡 Rendered with name = "${name}"`)
  }, [name])

  return (
    <div className="box">
      Hi, I am the <strong>{name}</strong> profile.
    </div>
  )
}

export default function LifecycleDemo() {
  const [isVisible, setIsVisible] = useState(true)
  const [name, setName] = useState('Ada')
  const [logs, setLogs] = useState([])

  function addLog(message) {
    setLogs((previous) => [...previous, message])
  }

  return (
    <div className="stack">
      <div className="row">
        <button className="btn btn-primary" onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Unmount Profile' : 'Mount Profile'}
        </button>
        <button className="btn" onClick={() => setName(name === 'Ada' ? 'Alan' : 'Ada')}>Change name (update)</button>
        <button className="btn" onClick={() => setLogs([])}>Clear log</button>
      </div>

      {isVisible && <Profile name={name} onLog={addLog} />}

      <div className="log">
        {logs.map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>
    </div>
  )
}
