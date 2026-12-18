import { useState } from 'react'
import { usePosts } from './usePosts.js'
import { getServerBehavior, setServerBehavior } from './postsApi.js'

// UI LAYER: shows the right thing for each state — loading, error, empty, success.
function PostList() {
  const { posts, status, error, reload } = usePosts()

  if (status === 'loading') {
    return <p className="box">⏳ Loading posts…</p>
  }

  if (status === 'error') {
    return (
      <div className="box box-bad stack">
        <span>⚠️ {error}</span>
        <button className="btn btn-small" onClick={reload}>Try again</button>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="box stack">
        <span>📭 No posts yet.</span>
        <button className="btn btn-small" onClick={reload}>Reload</button>
      </div>
    )
  }

  return (
    <div className="stack">
      <ul className="list-plain">
        {posts.map((post) => (
          <li key={post.id} className="box">
            <strong>{post.title}</strong> <span className="muted">by {post.author}</span>
          </li>
        ))}
      </ul>
      <button className="btn btn-small" style={{ alignSelf: 'start' }} onClick={reload}>Reload</button>
    </div>
  )
}

// Demo controls: choose how the fake server responds to the NEXT request
export default function ApiIntegrationDemo() {
  const [behavior, setBehavior] = useState(getServerBehavior)

  function handleBehaviorChange(event) {
    setServerBehavior(event.target.value)
    setBehavior(event.target.value)
  }

  return (
    <div className="stack">
      <div className="box row">
        <strong>Fake server:</strong>
        {['normal', 'empty', 'error'].map((option) => (
          <label key={option} className="row">
            <input type="radio" value={option} checked={behavior === option} onChange={handleBehaviorChange} />
            {option}
          </label>
        ))}
      </div>
      <PostList />
    </div>
  )
}
