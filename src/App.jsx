import { useEffect, useState } from 'react'
import { useHashRoute } from './hooks/useHashRoute.js'
import { allTopics, sections } from './topics/index.js'
import Sidebar from './layout/Sidebar.jsx'
import TopicPage from './layout/TopicPage.jsx'
import WelcomePage from './layout/WelcomePage.jsx'

export default function App() {
  const route = useHashRoute()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const topicIndex = allTopics.findIndex((topic) => topic.id === route)
  const topic = allTopics[topicIndex]

  // Scroll back to the top whenever the topic changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  return (
    <div className="app">
      <div className="mobile-bar">
        <button className="btn" onClick={() => setIsMenuOpen(true)} aria-label="Open topics menu">
          ☰ Topics
        </button>
        <span>{topic ? topic.title : 'React Learning Lab'}</span>
      </div>

      <Sidebar
        sections={sections}
        activeId={route}
        isOpen={isMenuOpen}
        onNavigate={() => setIsMenuOpen(false)}
      />
      {isMenuOpen && <div className="sidebar-backdrop" onClick={() => setIsMenuOpen(false)} />}

      <main className="main">
        {topic ? (
          // key={topic.id}: switching topics mounts a fresh page, so demos never share state
          <TopicPage
            key={topic.id}
            topic={topic}
            previousTopic={allTopics[topicIndex - 1]}
            nextTopic={allTopics[topicIndex + 1]}
          />
        ) : (
          <WelcomePage sections={sections} />
        )}
      </main>
    </div>
  )
}
