// BUSINESS LOGIC: plain JavaScript functions. No React, no JSX, no state.
// Given the same input, they always return the same output — easy to test and reuse.

export const DISCOUNT_THRESHOLD = 50 // orders of $50+ get 10% off

export function addItem(items, product) {
  const existing = items.find((item) => item.id === product.id)
  if (existing) {
    return items.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
  }
  return [...items, { ...product, quantity: 1 }]
}

export function removeItem(items, productId) {
  return items.filter((item) => item.id !== productId)
}

export function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function calculateDiscount(subtotal) {
  return subtotal >= DISCOUNT_THRESHOLD ? subtotal * 0.1 : 0
}

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`
}
