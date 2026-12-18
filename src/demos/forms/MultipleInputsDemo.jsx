import { useState } from 'react'

export default function MultipleInputsDemo() {
  // One state object for the whole form. Keys match each input's "name".
  const [form, setForm] = useState({
    fullName: '',
    age: 18,
    country: 'Canada',
    plan: 'free',
    newsletter: true,
    bio: '',
  })

  // ONE handler for every input
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm({
      ...form,
      // [name] is a "computed key": it uses the input's name as the property name
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  return (
    <div className="stack">
      <input className="input" name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} />
      <input className="input" name="age" type="number" value={form.age} onChange={handleChange} />

      <select className="input" name="country" value={form.country} onChange={handleChange}>
        <option>Canada</option>
        <option>Japan</option>
        <option>Brazil</option>
      </select>

      <div className="row">
        <label className="row"><input type="radio" name="plan" value="free" checked={form.plan === 'free'} onChange={handleChange} /> Free</label>
        <label className="row"><input type="radio" name="plan" value="pro" checked={form.plan === 'pro'} onChange={handleChange} /> Pro</label>
      </div>

      <label className="row">
        <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
        Subscribe to newsletter
      </label>

      <textarea className="input" name="bio" placeholder="Short bio" rows={2} value={form.bio} onChange={handleChange} />

      <pre className="box json">{JSON.stringify(form, null, 2)}</pre>
    </div>
  )
}
