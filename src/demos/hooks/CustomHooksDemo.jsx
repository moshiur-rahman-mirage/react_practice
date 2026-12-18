import { useEffect, useState } from 'react'

// A custom hook is a function whose name starts with "use" and that calls other hooks.
// It shares LOGIC, not state: every component that calls it gets its own state.

// Custom hook 1: an on/off switch
function useToggle(initialValue = false) {
  const [isOn, setIsOn] = useState(initialValue)
  const toggle = () => setIsOn((previous) => !previous)
  return [isOn, toggle]
}

// Custom hook 2: the current window width, updated on resize
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return width
}

export default function CustomHooksDemo() {
  // Each call to useToggle is independent
  const [isMuted, toggleMuted] = useToggle(false)
  const [isDarkMode, toggleDarkMode] = useToggle(true)
  const width = useWindowWidth()

  return (
    <div className="stack">
      <div className="box row">
        <button className="btn" onClick={toggleMuted}>{isMuted ? '🔇 Muted' : '🔊 Sound on'}</button>
        <button className="btn" onClick={toggleDarkMode}>{isDarkMode ? '🌙 Dark' : '☀️ Light'}</button>
      </div>
      <div className="box">
        Window width: <strong>{width}px</strong> — {width < 900 ? 'mobile layout' : 'desktop layout'}
        <p className="muted">Resize the browser window to see it update.</p>
      </div>
    </div>
  )
}
