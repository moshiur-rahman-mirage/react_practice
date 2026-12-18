import { useState } from 'react'

const products = ['Keyboard', 'Mouse', 'Monitor']

// Three sibling components need the same data (the cart).
// Siblings can't talk to each other directly, so the cart lives in their parent.

function Header({ cartCount }) {
  return (
    <div className="box row" style={{ justifyContent: 'space-between' }}>
      <strong>My Shop</strong>
      <span className="tag">🛒 {cartCount}</span>
    </div>
  )
}

function ProductList({ onAdd }) {
  return (
    <div className="row">
      {products.map((product) => (
        <button key={product} className="btn" onClick={() => onAdd(product)}>
          + {product}
        </button>
      ))}
    </div>
  )
}

function CartSummary({ items, onClear }) {
  if (items.length === 0) return <p className="muted">Your cart is empty.</p>
  return (
    <div className="box stack">
      <span>In cart: {items.join(', ')}</span>
      <button className="btn btn-small btn-danger" onClick={onClear}>Empty cart</button>
    </div>
  )
}

export default function SharingStateDemo() {
  // Single source of truth, shared with all three children through props
  const [cartItems, setCartItems] = useState([])

  return (
    <div className="stack">
      <Header cartCount={cartItems.length} />
      <ProductList onAdd={(product) => setCartItems([...cartItems, product])} />
      <CartSummary items={cartItems} onClear={() => setCartItems([])} />
    </div>
  )
}
