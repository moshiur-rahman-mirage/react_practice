// API LAYER: the only place that knows how to talk to the "server".
// Components and hooks call getPosts() and don't care whether it uses fetch, axios, or a fake.
//
// In a real app this file would look like:
//   export async function getPosts() {
//     const response = await fetch('/api/posts')
//     if (!response.ok) throw new Error(`Server error (${response.status})`)
//     return response.json()
//   }
//
// Here we fake the server so you can force each outcome.

const fakePosts = [
  { id: 1, title: 'Why I love React hooks', author: 'Ada' },
  { id: 2, title: 'Keys in lists, explained', author: 'Alan' },
  { id: 3, title: 'Lifting state up in practice', author: 'Grace' },
]

// Demo-only switch: 'normal' | 'empty' | 'error'
let serverBehavior = 'normal'

export function setServerBehavior(behavior) {
  serverBehavior = behavior
}

export function getServerBehavior() {
  return serverBehavior
}

export async function getPosts() {
  await new Promise((resolve) => setTimeout(resolve, 1000)) // simulate network delay

  if (serverBehavior === 'error') {
    throw new Error('Server error (500): could not load posts')
  }
  return serverBehavior === 'empty' ? [] : fakePosts
}
