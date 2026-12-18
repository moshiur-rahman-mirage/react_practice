import { useState } from 'react'
import { addItem, calculateDiscount, calculateSubtotal, removeItem } from './cartLogic.js'

// STATE LOGIC: a custom hook that connects the pure functions to React state.
// Components get simple values and actions; they don't know HOW the cart works.
export function useCart() {
  const [items, setItems] = useState([])

  const subtotal = calculateSubtotal(items)
  const discount = calculateDiscount(subtotal)

  return {
    items,
    subtotal,
    discount,
    total: subtotal - discount,
    add: (product) => setItems((current) => addItem(current, product)),
    remove: (productId) => setItems((current) => removeItem(current, productId)),
  }
}
