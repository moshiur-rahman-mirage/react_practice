// The home page: how to use the lab + an overview of every section.
export default function WelcomePage({ sections }) {
  const firstTopic = sections[0].topics[0]

  return (
    <div className="welcome">
      <header className="welcome-hero">
        <div className="topic-section-name">Welcome</div>
        <h1>React Learning Lab</h1>
        <p className="muted">
          A hands-on playground: every topic has a short explanation, a live demo you can click on, and the exact
          code that runs it.
        </p>
        <p>
          <a className="btn btn-primary btn-large" href={`#${firstTopic.id}`} style={{ textDecoration: 'none' }}>
            Start with “{firstTopic.title}” →
          </a>
        </p>
      </header>

      <div className="topic-grid-2">
        <section className="card">
          <h2 className="card-title">How each topic works</h2>
          <ol className="welcome-steps">
            <li><strong>1. Concept</strong> — what it is, in plain words</li>
            <li><strong>2. Why</strong> — the problem it solves</li>
            <li><strong>3. Example</strong> — the real source code of the demo</li>
            <li><strong>4. Try it</strong> — interact with the live demo</li>
            <li><strong>5. Under the hood</strong> — what React does internally</li>
            <li><strong>6. When to use</strong> — practical use cases</li>
            <li><strong>7. Common mistakes</strong> — traps to avoid</li>
          </ol>
        </section>

        <section className="card">
          <h2 className="card-title">How to experiment</h2>
          <ul>
            <li>
              Every demo lives in its own file in <code>src/demos/</code>. The file path is shown above each code
              sample.
            </li>
            <li>
              Open that file in your editor, change something and save. The page updates instantly (Vite hot
              reload).
            </li>
            <li>
              Broke something? Each demo is isolated, and the <strong>↺ Reset demo</strong> button starts it fresh.
            </li>
            <li>Keep the browser console open: some demos log to it.</li>
          </ul>
        </section>
      </div>

      <h2 style={{ margin: '1.5rem 0 0.75rem' }}>What you will learn</h2>
      <div className="topic-grid-3">
        {sections.map((section) => (
          <section key={section.id} className="card section-card">
            <h3>{section.title}</h3>
            <ul>
              {section.topics.map((topic) => (
                <li key={topic.id}>
                  <a href={`#${topic.id}`}>{topic.title}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
