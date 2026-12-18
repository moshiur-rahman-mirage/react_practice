import { useState } from 'react'

// Composition = building bigger components out of smaller ones, like LEGO.

function Avatar({ name }) {
  const initials = name.slice(0, 2).toUpperCase()
  return (
    <div className="tag" style={{ fontSize: '1rem', padding: '0.5rem 0.65rem' }}>
      {initials}
    </div>
  )
}

function UserInfo({ name, job }) {
  return (
    <div>
      <strong>{name}</strong>
      <div className="muted">{job}</div>
    </div>
  )
}

function FollowButton() {
  // Each FollowButton remembers its own state
  const [isFollowing, setIsFollowing] = useState(false)
  return (
    <button className={`btn ${isFollowing ? '' : 'btn-primary'}`} onClick={() => setIsFollowing(!isFollowing)}>
      {isFollowing ? 'Following ✓' : 'Follow'}
    </button>
  )
}

// ProfileCard is composed of Avatar + UserInfo + FollowButton
function ProfileCard({ name, job }) {
  return (
    <div className="box row" style={{ justifyContent: 'space-between' }}>
      <div className="row">
        <Avatar name={name} />
        <UserInfo name={name} job={job} />
      </div>
      <FollowButton />
    </div>
  )
}

// The page is composed of ProfileCards
export default function CompositionDemo() {
  return (
    <div className="stack">
      <ProfileCard name="Ada Lovelace" job="Mathematician" />
      <ProfileCard name="Alan Turing" job="Computer scientist" />
      <ProfileCard name="Hedy Lamarr" job="Inventor" />
    </div>
  )
}
