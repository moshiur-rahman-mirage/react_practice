import { useState } from 'react'

// Validation rules live in a plain function: values in, errors out.
// Easy to read, easy to test, no React needed.
function validate(values) {
  const errors = {}
  if (!values.email) {
    errors.email = 'Email is required'
  } else if (!values.email.includes('@')) {
    errors.email = 'Email must contain @'
  }
  if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }
  if (values.confirm !== values.password) {
    errors.confirm = 'Passwords do not match'
  }
  return errors
}

export default function ValidationDemo() {
  const [values, setValues] = useState({ email: '', password: '', confirm: '' })
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false)
  const [success, setSuccess] = useState(false)

  // Errors are calculated from the current values on every render (no extra state needed)
  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
    setSuccess(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setHasTriedSubmit(true)
    if (isValid) setSuccess(true)
  }

  // Only show errors after the first submit attempt, so we don't yell at the user while they type
  function errorFor(field) {
    return hasTriedSubmit ? errors[field] : undefined
  }

  return (
    <form className="stack" onSubmit={handleSubmit} noValidate>
      <Field
        label="Email"
        name="email"
        value={values.email}
        error={errorFor('email')}
        onChange={handleChange}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        value={values.password}
        error={errorFor('password')}
        onChange={handleChange}
      />
      <Field
        label="Confirm password"
        name="confirm"
        type="password"
        value={values.confirm}
        error={errorFor('confirm')}
        onChange={handleChange}
      />

      <button className="btn btn-primary" type="submit">Sign up</button>
      {success && <p className="box box-good">✅ All good — account created!</p>}
    </form>
  )
}

function Field({ label, error, ...inputProps }) {
  return (
    <label className="field">
      {label}
      <input className={`input ${error ? 'input-error' : ''}`} {...inputProps} />
      {error && <span className="error-text">{error}</span>}
    </label>
  )
}
