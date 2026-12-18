import { useState } from 'react'

// A reusable Button: a few clear props + "...rest" passes anything else (onClick, disabled…)
function Button({ variant = 'default', size = 'normal', children, ...rest }) {
  const classes = ['btn']
  if (variant === 'primary') classes.push('btn-primary')
  if (variant === 'danger') classes.push('btn-danger')
  if (size === 'small') classes.push('btn-small')
  if (size === 'large') classes.push('btn-large')

  return (
    <button className={classes.join(' ')} {...rest}>
      {children}
    </button>
  )
}

// A reusable Card: title + any content (children) + optional footer
function Card({ title, footer, children }) {
  return (
    <div className="box stack">
      <h4>{title}</h4>
      <div>{children}</div>
      {footer && <div className="row">{footer}</div>}
    </div>
  )
}

export default function ReusableComponentsDemo() {
  const [likes, setLikes] = useState(0)
  const [isDeleted, setIsDeleted] = useState(false)

  return (
    <div className="stack">
      <div className="row">
        <Button size="small">Small</Button>
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="danger" size="large">Large danger</Button>
        <Button disabled>Disabled</Button>
      </div>

      <Card title="A post about React" footer={<Button onClick={() => setLikes(likes + 1)}>👍 {likes}</Button>}>
        Reusable components accept props for what changes and keep the rest the same.
      </Card>

      <Card
        title="Danger zone"
        footer={
          <Button variant="danger" onClick={() => setIsDeleted(true)} disabled={isDeleted}>
            {isDeleted ? 'Deleted' : 'Delete account'}
          </Button>
        }
      >
        Same Card, completely different content.
      </Card>
    </div>
  )
}
