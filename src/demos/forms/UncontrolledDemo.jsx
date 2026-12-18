import { useRef, useState } from 'react'

export default function UncontrolledDemo() {
  const [result, setResult] = useState('')

  // Way 1: read the value through a ref, only when we need it
  const cityRef = useRef(null)

  function handleReadRef() {
    setResult(`Ref says: city = "${cityRef.current.value}"`)
  }

  // Way 2: let the <form> collect values (by their "name") with FormData
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.target)
    setResult(`FormData says: color = "${formData.get('color')}", pet = "${formData.get('pet')}"`)
  }

  return (
    <div className="stack">
      <div className="box stack">
        <h4>With a ref</h4>
        {/* defaultValue (not value): sets the starting text, then the DOM owns it */}
        <input ref={cityRef} className="input" defaultValue="Paris" />
        <button className="btn" onClick={handleReadRef}>Read the value</button>
      </div>

      <form className="box stack" onSubmit={handleSubmit}>
        <h4>With FormData</h4>
        <input name="color" className="input" defaultValue="Blue" />
        <select name="pet" className="input" defaultValue="cat">
          <option value="cat">Cat</option>
          <option value="dog">Dog</option>
        </select>
        <button className="btn btn-primary" type="submit">Submit</button>
      </form>

      {result && <p className="box box-good">{result}</p>}
    </div>
  )
}
