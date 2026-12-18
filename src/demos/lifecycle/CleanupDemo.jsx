import { useEffect, useState } from 'react'

function Stopwatch({ onLog }) {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    if (!isRunning) return // nothing to set up, nothing to clean up

    onLog('▶ setInterval started')
    const intervalId = setInterval(() => setSeconds((s) => s + 1), 1000)

    // Cleanup runs when: isRunning changes (before the next effect), or the component unmounts
    return () => {
      clearInterval(intervalId)
      onLog('⏹ clearInterval (cleanup)')
    }
  }, [isRunning]) // (onLog left out on purpose: it only appends to the log)

  return (
    <div className="box row" style={{ justifyContent: 'space-between' }}>
      <span className="big-number">{seconds}s</span>
      <button className="btn" onClick={() => setIsRunning(!isRunning)}>{isRunning ? 'Pause' : 'Resume'}</button>
    </div>
  )
}

export default function CleanupDemo() {
  const [showStopwatch, setShowStopwatch] = useState(true)
  const [logs, setLogs] = useState([])

  function addLog(message) {
    setLogs((previous) => [...previous, message])
  }

  return (
    <div className="stack">
      <div className="row">
        <button className="btn btn-primary" onClick={() => setShowStopwatch(!showStopwatch)}>
          {showStopwatch ? 'Unmount stopwatch' : 'Mount stopwatch'}
        </button>
        <button className="btn" onClick={() => setLogs([])}>Clear log</button>
      </div>

      {showStopwatch && <Stopwatch onLog={addLog} />}

      <div className="log">
        {logs.map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>
    </div>
  )
}
