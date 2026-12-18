import { useState } from 'react'

export default function FormSubmitDemo() {
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState('5')
  const [submitted, setSubmitted] = useState(null)

  function handleSubmit(event) {
    // Without this line, the browser would reload the page
    event.preventDefault()

    // In a real app, you would send this to a server here
    setSubmitted({ message, rating })

    // Reset the form fields
    setMessage('')
    setRating('5')
  }

  return (
    <div className="stack">
      {/* onSubmit on the <form> catches the button click AND pressing Enter */}
      <form className="stack" onSubmit={handleSubmit}>
        <label className="field">
          Feedback
          <input className="input" value={message} onChange={(event) => setMessage(event.target.value)} required />
        </label>
        <label className="field">
          Rating
          <select className="input" value={rating} onChange={(event) => setRating(event.target.value)}>
            <option value="5">★★★★★</option>
            <option value="4">★★★★</option>
            <option value="3">★★★</option>
          </select>
        </label>
        <button className="btn btn-primary" type="submit">Send feedback</button>
      </form>

      {submitted && (
        <div className="box box-good">
          <strong>Thanks!</strong> We received: “{submitted.message}” with {submitted.rating} stars.
        </div>
      )}
    </div>
  )
}
