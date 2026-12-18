import { useState } from 'react'

const initialFruits = [
  { id: 1, name: 'Apple', emoji: '🍎' },
  { id: 2, name: 'Banana', emoji: '🍌' },
  { id: 3, name: 'Cherry', emoji: '🍒' },
]

export default function ListsDemo() {
  const [fruits, setFruits] = useState(initialFruits)
  const [newName, setNewName] = useState('')
  const [filter, setFilter] = useState('')

  function addFruit() {
    if (!newName.trim()) return
    setFruits([...fruits, { id: Date.now(), name: newName.trim(), emoji: '🍏' }])
    setNewName('')
  }

  // Lists are plain arrays: filter first, then map each item to JSX
  const visibleFruits = fruits.filter((fruit) => fruit.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="stack">
      <div className="row">
        <input
          className="input"
          placeholder="New fruit"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
        />
        <button className="btn btn-primary" onClick={addFruit}>Add</button>
      </div>
      <input
        className="input"
        placeholder="Filter the list…"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />

      <ul className="list-plain">
        {/* .map() turns each data item into a <li>. Each needs a unique key. */}
        {visibleFruits.map((fruit) => (
          <li key={fruit.id} className="box">
            {fruit.emoji} {fruit.name}
          </li>
        ))}
      </ul>

      {visibleFruits.length === 0 && <p className="muted">No fruits match.</p>}
    </div>
  )
}
