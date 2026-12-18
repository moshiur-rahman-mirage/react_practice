import { useEffect, useState } from 'react'
import { getPosts } from './postsApi.js'

// DATA HOOK: calls the API layer and tracks the request's status.
// status is one of: 'loading' | 'error' | 'success'
export function usePosts() {
  const [posts, setPosts] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let ignore = false // ignore responses from outdated requests
    setStatus('loading')

    getPosts()
      .then((data) => {
        if (ignore) return
        setPosts(data)
        setStatus('success')
      })
      .catch((err) => {
        if (ignore) return
        setError(err.message)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [reloadCount]) // changing reloadCount re-runs the effect = fetch again

  const reload = () => setReloadCount((count) => count + 1)

  return { posts, status, error, reload }
}
