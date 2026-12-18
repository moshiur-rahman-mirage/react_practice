import { useState } from 'react'

const startingItems = [
  { id: 1, label: 'Apple' },
  { id: 2, label: 'Banana' },
  { id: 3, label: 'Cherry' },
]

// Each row has its own input. The text you type lives inside the input (in the DOM),
// so React must know which row is which — that's what the key is for.
function Row({ label }) {
  return (
    <li className="row">
      <span style={{ width: 70 }}>{label}</span>
      <input className="input" placeholder={`note about ${label}`} />
    </li>
  )
}

export default function KeysDemo() {
  const [items, setItems] = useState(startingItems)

  function addToTop() {
    const newItem = { id: Date.now(), label: `New ${items.length + 1}` }
    setItems([newItem, ...items])
  }

  return (
    <div className="stack">
      <button className="btn btn-primary" onClick={addToTop}>Add item to the TOP</button>

      <div className="box box-bad">
        <h4>❌ key = index</h4>
        <ul className="list-plain">
          {items.map((item, index) => (
            <Row key={index} label={item.label} />
          ))}
        </ul>
      </div>

      <div className="box box-good">
        <h4>✅ key = item.id</h4>
        <ul className="list-plain">
          {items.map((item) => (
            <Row key={item.id} label={item.label} />
          ))}
        </ul>
      </div>
    </div>
  )
}
