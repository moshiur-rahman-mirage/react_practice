import { useMemo, useState } from 'react'

// Pretend this is an expensive calculation: it blocks for ~150ms.
function slowDouble(number) {
  const start = performance.now()
  while (performance.now() - start < 150) {
    // busy waiting on purpose
  }
  return number * 2
}

function WithoutMemo() {
  const [number, setNumber] = useState(1)
  const [isDark, setIsDark] = useState(false)

  // Runs on EVERY render — even when only isDark changed
  const doubled = slowDouble(number)

  return (
    <Panel
      title="❌ Without useMemo"
      isDark={isDark}
      number={number}
      doubled={doubled}
      onNumberChange={setNumber}
      onToggleTheme={() => setIsDark(!isDark)}
    />
  )
}

function WithMemo() {
  const [number, setNumber] = useState(1)
  const [isDark, setIsDark] = useState(false)

  // Only re-calculates when "number" changes. Toggling the theme reuses the cached result.
  const doubled = useMemo(() => slowDouble(number), [number])

  return (
    <Panel
      title="✅ With useMemo"
      isDark={isDark}
      number={number}
      doubled={doubled}
      onNumberChange={setNumber}
      onToggleTheme={() => setIsDark(!isDark)}
    />
  )
}

// Shared UI so both versions look the same
function Panel({ title, isDark, number, doubled, onNumberChange, onToggleTheme }) {
  return (
    <div className="box stack" style={{ background: isDark ? '#222' : undefined, color: isDark ? '#eee' : undefined }}>
      <h4>{title}</h4>
      <input className="input" type="number" value={number} onChange={(event) => onNumberChange(Number(event.target.value))} />
      <p>Doubled: <strong>{doubled}</strong></p>
      <button className="btn" onClick={onToggleTheme}>Toggle theme</button>
    </div>
  )
}

export default function UseMemoDemo() {
  return (
    <div className="grid-2">
      <WithoutMemo />
      <WithMemo />
    </div>
  )
}
