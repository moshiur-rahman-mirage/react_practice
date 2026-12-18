import { useReducer } from 'react'

const initialState = { count: 0, step: 1 }

// The reducer: (current state, action) => next state.
// ALL the update logic is in one place, outside the component.
function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + state.step }
    case 'decrement':
      return { ...state, count: state.count - state.step }
    case 'setStep':
      return { ...state, step: action.step }
    case 'reset':
      return initialState
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

export default function UseReducerDemo() {
  // dispatch(action) sends an action to the reducer
  const [state, dispatch] = useReducer(counterReducer, initialState)

  return (
    <div className="stack">
      <div className="big-number">{state.count}</div>

      <div className="row">
        <button className="btn" onClick={() => dispatch({ type: 'decrement' })}>− {state.step}</button>
        <button className="btn btn-primary" onClick={() => dispatch({ type: 'increment' })}>+ {state.step}</button>
        <button className="btn" onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>

      <label className="row">
        Step:
        <select
          className="input"
          value={state.step}
          onChange={(event) => dispatch({ type: 'setStep', step: Number(event.target.value) })}
        >
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </label>

      <pre className="box json">state = {JSON.stringify(state)}</pre>
    </div>
  )
}
