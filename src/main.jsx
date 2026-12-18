import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// StrictMode runs extra checks in development only.
// One visible effect: in dev, effects run twice on mount (mount → cleanup → mount).
// The Lifecycle topics show and explain this.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
