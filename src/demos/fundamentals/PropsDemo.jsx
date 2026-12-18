import { useState } from 'react'

// The CHILD: receives data through props and only displays it.
// "currency = '$'" is a default value, used when the parent doesn't pass one.
function ProductCard({ name, price, inStock, currency = '$' }) {
  return (
    <div className="box">
      <h4>{name}</h4>
      <p>
        {currency}
        {price.toFixed(2)}
      </p>
      <span className="tag">{inStock ? 'In stock' : 'Sold out'}</span>
    </div>
  )
}

// The PARENT: owns the data and passes it down as props.
export default function PropsDemo() {
  const [name, setName] = useState('Coffee mug')
  const [price, setPrice] = useState(12.5)
  const [inStock, setInStock] = useState(true)

  return (
    <div className="stack">
      <div className="stack box">
        <strong>Parent controls (change the props):</strong>
        <input className="input" value={name} onChange={(event) => setName(event.target.value)} />
        <input
          className="input"
          type="number"
          value={price}
          onChange={(event) => setPrice(Number(event.target.value))}
        />
        <label className="row">
          <input type="checkbox" checked={inStock} onChange={(event) => setInStock(event.target.checked)} />
          In stock
        </label>
      </div>

      <strong>Child output:</strong>
      {/* Props look like HTML attributes. Non-string values go in { } */}
      <ProductCard name={name} price={price} inStock={inStock} />
      <ProductCard name={name} price={price * 0.9} inStock={inStock} currency="€" />
    </div>
  )
}
