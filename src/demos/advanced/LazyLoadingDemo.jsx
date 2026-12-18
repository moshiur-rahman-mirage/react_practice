import { lazy, Suspense, useState } from 'react'

// A fake delay so you can actually see the loading state (real networks are often fast)
function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

// lazy() + dynamic import(): the chart's code is NOT part of the main bundle.
// It is downloaded the first time <HeavyChart /> is rendered.
const HeavyChart = lazy(() => wait(1500).then(() => import('./HeavyChart.jsx')))

export default function LazyLoadingDemo() {
  const [showChart, setShowChart] = useState(false)

  return (
    <div className="stack">
      <button className="btn btn-primary" onClick={() => setShowChart(!showChart)}>
        {showChart ? 'Hide chart' : 'Show chart'}
      </button>

      {showChart && (
        // Suspense shows the fallback while the lazy component's code is loading
        <Suspense fallback={<p className="box">⏳ Downloading chart code…</p>}>
          <HeavyChart />
        </Suspense>
      )}
    </div>
  )
}
