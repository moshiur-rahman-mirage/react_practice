// Renders text where `backticks` become <code> elements.
// Example: "Call `useState` at the top" -> Call <code>useState</code> at the top
export default function RichText({ text }) {
  const parts = text.split('`')
  return parts.map((part, index) =>
    // Odd-numbered parts were between backticks
    index % 2 === 1 ? <code key={index}>{part}</code> : part,
  )
}
