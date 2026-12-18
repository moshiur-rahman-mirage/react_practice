import { useCart } from './useCart.js'
import { DISCOUNT_THRESHOLD, formatPrice } from './cartLogic.js'

// UI ONLY: this file decides what things look like.
// All the rules (totals, discounts, adding/removing) live in cartLogic.js and useCart.js.

const products = [
  { id: 1, name: 'T-shirt', price: 15 },
  { id: 2, name: 'Hoodie', price: 35 },
  { id: 3, name: 'Cap', price: 10 },
]

export default function SeparatingLogicDemo() {
  const cart = useCart()

  return (
    <div className="stack">
      <div className="row">
        {products.map((product) => (
          <button key={product.id} className="btn" onClick={() => cart.add(product)}>
            + {product.name} ({formatPrice(product.price)})
          </button>
        ))}
      </div>

      {cart.items.length === 0 ? (
        <p className="muted">Cart is empty.</p>
      ) : (
        <ul className="list-plain">
          {cart.items.map((item) => (
            <li key={item.id} className="box row" style={{ justifyContent: 'space-between' }}>
              <span>
                {item.quantity} × {item.name}
              </span>
              <button className="btn btn-small btn-danger" onClick={() => cart.remove(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}

      <div className="box">
        <div>Subtotal: {formatPrice(cart.subtotal)}</div>
        <div className="success-text">Discount: −{formatPrice(cart.discount)}</div>
        <strong>Total: {formatPrice(cart.total)}</strong>
        <p className="muted" style={{ margin: 0 }}>10% off orders of {formatPrice(DISCOUNT_THRESHOLD)} or more.</p>
      </div>
    </div>
  )
}
