import { useState } from 'react'

// Cheat sheet — use methods that RETURN A NEW ARRAY:
//   add    -> [...items, newItem]
//   remove -> items.filter(...)
//   update -> items.map(...)
// Avoid methods that change the array in place: push, splice, sort, reverse.

const initialTodos = [
  { id: 1, text: 'Buy milk', done: false },
  { id: 2, text: 'Walk the dog', done: true },
]

export default function ArraysInStateDemo() {
  const [todos, setTodos] = useState(initialTodos)
  const [text, setText] = useState('')

  function addTodo() {
    if (!text.trim()) return
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
  }

  function removeTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  function toggleTodo(id) {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)))
  }

  function sortAlphabetically() {
    // .sort() mutates, so sort a copy
    setTodos([...todos].sort((a, b) => a.text.localeCompare(b.text)))
  }

  return (
    <div className="stack">
      <div className="row">
        <input className="input" value={text} placeholder="New todo" onChange={(event) => setText(event.target.value)} />
        <button className="btn btn-primary" onClick={addTodo}>Add</button>
        <button className="btn" onClick={sortAlphabetically}>Sort A–Z</button>
      </div>

      <ul className="list-plain">
        {todos.map((todo) => (
          <li key={todo.id} className="box row">
            <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} />
            <span className={todo.done ? 'done' : ''} style={{ flex: 1 }}>{todo.text}</span>
            <button className="btn btn-small btn-danger" onClick={() => removeTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
