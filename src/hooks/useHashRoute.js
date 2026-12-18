import { useEffect, useState } from 'react'

// A tiny router: the current topic id lives in the URL hash (e.g. #use-state).
// Links are plain <a href="#use-state">, so the back button and bookmarks just work.
// For this app, React Router would be overkill.
export function useHashRoute() {
  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    function handleHashChange() {
      setRoute(readHash())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}

function readHash() {
  return window.location.hash.slice(1) // "#use-state" -> "use-state"
}
