import { useState } from 'react'

export default function ObjectsInStateDemo() {
  const [user, setUser] = useState({
    name: 'Ada',
    age: 36,
    address: { city: 'London', country: 'UK' },
  })

  // Copy all old fields with ...user, then overwrite the one that changed
  function handleNameChange(event) {
    setUser({ ...user, name: event.target.value })
  }

  function celebrateBirthday() {
    setUser({ ...user, age: user.age + 1 })
  }

  // Nested objects need a copy at EVERY level you change
  function handleCityChange(event) {
    setUser({
      ...user,
      address: { ...user.address, city: event.target.value },
    })
  }

  return (
    <div className="stack">
      <label className="field">
        Name
        <input className="input" value={user.name} onChange={handleNameChange} />
      </label>
      <label className="field">
        City (nested inside address)
        <input className="input" value={user.address.city} onChange={handleCityChange} />
      </label>
      <button className="btn btn-primary" onClick={celebrateBirthday}>Birthday! (age + 1)</button>

      <pre className="box json">{JSON.stringify(user, null, 2)}</pre>
    </div>
  )
}
