import { useEffect, useState } from 'react'

// A free public test API (no key needed)
const API_URL = 'https://jsonplaceholder.typicode.com/users'

export default function FetchingDataDemo() {
  const [userId, setUserId] = useState(1)
  const [useBrokenUrl, setUseBrokenUrl] = useState(false)

  // Three pieces of state for the three possible outcomes
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // If userId changes before this request finishes, we ignore the old response.
    // This prevents a slow, outdated response from overwriting a newer one.
    let ignore = false

    setIsLoading(true)
    setError(null)

    const url = useBrokenUrl ? `${API_URL}-broken/${userId}` : `${API_URL}/${userId}`

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
        return response.json()
      })
      .then((data) => {
        if (!ignore) setUser(data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [userId, useBrokenUrl]) // Re-fetch whenever these change

  return (
    <div className="stack">
      <div className="row">
        <label>User id:</label>
        <select className="input" value={userId} onChange={(event) => setUserId(Number(event.target.value))}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
            <option key={id} value={id}>{id}</option>
          ))}
        </select>
        <label className="row">
          <input type="checkbox" checked={useBrokenUrl} onChange={(event) => setUseBrokenUrl(event.target.checked)} />
          Use a broken URL
        </label>
      </div>

      {isLoading && <p className="box">⏳ Loading user {userId}…</p>}
      {!isLoading && error && <p className="box box-bad">⚠️ {error}</p>}
      {!isLoading && !error && user && (
        <div className="box">
          <h4>{user.name}</h4>
          <p>📧 {user.email}</p>
          <p>🏢 {user.company.name}</p>
          <p className="muted">📍 {user.address.city}</p>
        </div>
      )}
    </div>
  )
}
