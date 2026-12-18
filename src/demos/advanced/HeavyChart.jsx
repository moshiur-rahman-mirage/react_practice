// This file is loaded LAZILY by LazyLoadingDemo.jsx.
// Vite puts it in its own JavaScript file (a "chunk") that is only downloaded when needed.

const sales = [
  { month: 'Jan', value: 30 },
  { month: 'Feb', value: 55 },
  { month: 'Mar', value: 42 },
  { month: 'Apr', value: 80 },
  { month: 'May', value: 64 },
]

export default function HeavyChart() {
  return (
    <div className="box stack">
      <h4>Monthly sales (pretend this is a big chart library)</h4>
      {sales.map((item) => (
        <div key={item.month} className="row">
          <span style={{ width: 36 }}>{item.month}</span>
          <div style={{ width: `${item.value}%`, height: 14, background: 'var(--accent)', borderRadius: 4 }} />
          <span className="muted">{item.value}</span>
        </div>
      ))}
    </div>
  )
}
