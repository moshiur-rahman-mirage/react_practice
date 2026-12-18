import { Fragment, useState } from 'react'

// A <tr> may only contain <td>s. A wrapping <div> here would be invalid HTML.
// The short syntax <>...</> groups the cells WITHOUT adding a DOM element.
function Columns() {
  return (
    <>
      <td>Fragment</td>
      <td>adds no extra element</td>
    </>
  )
}

const initialTerms = [
  { id: 1, term: 'JSX', meaning: 'HTML-like syntax inside JavaScript' },
  { id: 2, term: 'Props', meaning: 'Inputs passed to a component' },
]

export default function FragmentDemo() {
  const [terms, setTerms] = useState(initialTerms)

  function addTerm() {
    setTerms([...terms, { id: Date.now(), term: 'State', meaning: 'Data a component remembers' }])
  }

  return (
    <div className="stack">
      <table className="box">
        <tbody>
          <tr>
            <Columns />
          </tr>
        </tbody>
      </table>

      <button className="btn btn-primary" onClick={addTerm}>Add a term</button>

      {/* Each term renders TWO elements (dt + dd). In a list they need a key,
          and the short <> syntax can't take a key — so we use <Fragment key=...> */}
      <dl className="box">
        {terms.map((item) => (
          <Fragment key={item.id}>
            <dt><strong>{item.term}</strong></dt>
            <dd className="muted">{item.meaning}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  )
}
