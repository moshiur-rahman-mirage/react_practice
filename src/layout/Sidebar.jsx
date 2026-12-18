import { useState } from 'react'

export default function Sidebar({ sections, activeId, isOpen, onNavigate }) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()

  // Keep only sections that still have matching topics
  const visibleSections = sections
    .map((section) => ({
      ...section,
      topics: section.topics.filter((topic) => topic.title.toLowerCase().includes(query)),
    }))
    .filter((section) => section.topics.length > 0)

  return (
    <nav className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Topics">
      <a href="#" className="sidebar-brand" onClick={onNavigate}>
        <span className="brand-logo">⚛</span> React Learning Lab
      </a>

      <input
        className="input sidebar-search"
        type="search"
        placeholder="Search topics…"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {visibleSections.length === 0 && <p className="sidebar-empty">No topics match “{search}”.</p>}

      {visibleSections.map((section) => (
        <div key={section.id} className="sidebar-section">
          <h2 className="sidebar-section-title">{section.title}</h2>
          {section.topics.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              className={`sidebar-link ${topic.id === activeId ? 'active' : ''}`}
              onClick={onNavigate}
            >
              {topic.title}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}
