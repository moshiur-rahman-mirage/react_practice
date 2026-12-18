import { useState } from 'react'

export default function ImmutabilityDemo() {
  const [tasks, setTasks] = useState(['Learn JSX', 'Learn props'])

  // ❌ Mutating: we change the existing array, then hand React the SAME array.
  // React compares old === new, sees "same array", and skips the re-render.
  function addByMutating() {
    tasks.push(`Task ${tasks.length + 1}`)
    setTasks(tasks)
  }

  // ✅ Immutable update: build a NEW array that contains the old items + the new one.
  function addByCopying() {
    setTasks([...tasks, `Task ${tasks.length + 1}`])
  }

  return (
    <div className="stack">
      <div className="row">
        <button className="btn btn-danger" onClick={addByMutating}>Add (mutate — broken)</button>
        <button className="btn btn-primary" onClick={addByCopying}>Add (new array — correct)</button>
      </div>
      <p className="muted">Tasks on screen: {tasks.length}</p>
      <ul className="list-plain">
        {tasks.map((task, index) => (
          <li key={index} className="box">{task}</li>
        ))}
      </ul>
    </div>
  )
}
