import { Suspense, use, useState } from 'react'

const quotes = [
  'Talk is cheap. Show me the code.',
  'Simplicity is prerequisite for reliability.',
  'First, solve the problem. Then, write the code.',
  'Make it work, make it right, make it fast.',
]

// A fake API call: resolves with a random quote after 1.2 seconds
function fetchQuote() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(quotes[Math.floor(Math.random() * quotes.length)]), 1200)
  })
}

// use(promise) "suspends" this component until the promise resolves.
// No loading state, no useEffect: the nearest <Suspense> handles the waiting.
function Quote({ quotePromise }) {
  const quote = use(quotePromise)
  return <blockquote className="box">“{quote}”</blockquote>
}

export default function SuspenseDemo() {
  // The promise must be created OUTSIDE the suspending component (here: in state),
  // otherwise each render would create a new promise and wait forever.
  const [quotePromise, setQuotePromise] = useState(() => fetchQuote())

  return (
    <div className="stack">
      <button className="btn btn-primary" onClick={() => setQuotePromise(fetchQuote())}>Load another quote</button>

      <Suspense fallback={<p className="box">⏳ Loading quote…</p>}>
        <Quote quotePromise={quotePromise} />
      </Suspense>
    </div>
  )
}
