import { createContext, useContext, useState } from 'react'

// 1. Create the context (with a default value used when there's no provider above)
const ThemeContext = createContext('light')

const themes = {
  light: { background: '#ffffff', color: '#222222', border: '#dddddd' },
  dark: { background: '#222233', color: '#f0f0f0', border: '#444455' },
}

// 3. Any component below the provider can read the value with useContext —
//    no matter how deep, and without props in between.
function ThemedButton({ children }) {
  const theme = useContext(ThemeContext)
  const colors = themes[theme]
  return (
    <button className="btn" style={{ background: colors.background, color: colors.color, borderColor: colors.border }}>
      {children}
    </button>
  )
}

function ThemedPanel({ children }) {
  const theme = useContext(ThemeContext)
  const colors = themes[theme]
  return (
    <div className="stack" style={{ ...colors, padding: 12, borderRadius: 8, border: `1px solid ${colors.border}` }}>
      <span>Current theme: {theme}</span>
      {children}
    </div>
  )
}

// Toolbar doesn't know or care about the theme. It passes no theme props.
function Toolbar() {
  return (
    <div className="row">
      <ThemedButton>Save</ThemedButton>
      <ThemedButton>Cancel</ThemedButton>
    </div>
  )
}

export default function ContextDemo() {
  const [theme, setTheme] = useState('light')

  return (
    // 2. Provide a value to everything inside
    <ThemeContext value={theme}>
      <div className="stack">
        <button className="btn btn-primary" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </button>
        <ThemedPanel>
          <Toolbar />
        </ThemedPanel>
      </div>
    </ThemeContext>
  )
}
