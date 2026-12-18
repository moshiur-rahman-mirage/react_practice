import { useState } from 'react'
import { createPortal } from 'react-dom'

// The modal's look: a dark full-screen overlay with a box in the middle
function ModalContent({ onClose, children }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'grid',
        placeItems: 'center',
        background: 'rgb(0 0 0 / 0.5)',
      }}
    >
      <div className="box stack" style={{ background: 'var(--surface)', maxWidth: 320 }}>
        {children}
        <button className="btn btn-primary" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

export default function PortalDemo() {
  const [openModal, setOpenModal] = useState(null) // null | 'inline' | 'portal'
  const [clicks, setClicks] = useState(0)
  const close = () => setOpenModal(null)

  return (
    // Clicks inside the portal still bubble up to this div through the REACT tree,
    // even though the portal's DOM lives in document.body.
    <div className="stack" onClick={() => setClicks(clicks + 1)}>
      {/* Like many real layouts, this box clips its content (overflow + transform).
          Even a position: fixed child gets trapped inside it. */}
      <div className="box stack" style={{ overflow: 'hidden', height: 130, transform: 'translateZ(0)' }}>
        <span>A small box that clips its content</span>
        <div className="row">
          <button className="btn" onClick={() => setOpenModal('inline')}>Open modal (no portal)</button>
          <button className="btn btn-primary" onClick={() => setOpenModal('portal')}>Open modal (portal)</button>
        </div>

        {/* ❌ Rendered right here: trapped and clipped by the box */}
        {openModal === 'inline' && (
          <ModalContent onClose={close}>
            <p>I'm stuck inside the small box!</p>
          </ModalContent>
        )}

        {/* ✅ createPortal(jsx, domNode): render into document.body instead */}
        {openModal === 'portal' &&
          createPortal(
            <ModalContent onClose={close}>
              <h4>Hello from a portal!</h4>
              <p>My DOM lives in document.body, so nothing can clip me.</p>
            </ModalContent>,
            document.body,
          )}
      </div>
      <p className="muted">Clicks counted by the parent div (including clicks inside the portal): {clicks}</p>
    </div>
  )
}
