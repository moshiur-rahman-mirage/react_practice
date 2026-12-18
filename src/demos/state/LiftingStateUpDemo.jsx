import { useState } from 'react'

// BEFORE: each panel owns its own state, so they can't coordinate.
// Both panels can be open at the same time.
function IndependentPanel({ title, children }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="box">
      <button className="btn btn-small" onClick={() => setIsOpen(!isOpen)}>{isOpen ? '▾' : '▸'} {title}</button>
      {isOpen && <p style={{ marginTop: 8 }}>{children}</p>}
    </div>
  )
}

// AFTER: the panel owns no state. The parent tells it whether it's open
// (isOpen prop) and what to do when clicked (onToggle prop).
function ControlledPanel({ title, isOpen, onToggle, children }) {
  return (
    <div className="box">
      <button className="btn btn-small" onClick={onToggle}>{isOpen ? '▾' : '▸'} {title}</button>
      {isOpen && <p style={{ marginTop: 8 }}>{children}</p>}
    </div>
  )
}

export default function LiftingStateUpDemo() {
  // The state was "lifted up" to the common parent
  const [openPanel, setOpenPanel] = useState('first')

  return (
    <div className="stack">
      <strong>Before: state inside each panel</strong>
      <IndependentPanel title="Panel A">I have my own isOpen state.</IndependentPanel>
      <IndependentPanel title="Panel B">So do I — we can't coordinate.</IndependentPanel>

      <strong>After: state lifted up to the parent</strong>
      <ControlledPanel title="Panel 1" isOpen={openPanel === 'first'} onToggle={() => setOpenPanel('first')}>
        The parent decides that only one panel is open at a time.
      </ControlledPanel>
      <ControlledPanel title="Panel 2" isOpen={openPanel === 'second'} onToggle={() => setOpenPanel('second')}>
        Opening me closes Panel 1 automatically.
      </ControlledPanel>
    </div>
  )
}
