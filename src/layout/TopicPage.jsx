import { getDemoComponent } from '../demoFiles.js'
import CodeViewer from './CodeViewer.jsx'
import DemoFrame from './DemoFrame.jsx'
import RichText from './RichText.jsx'

// Every topic follows the same 7-step teaching structure.
export default function TopicPage({ topic, previousTopic, nextTopic }) {
  const Demo = getDemoComponent(topic.demo)
  const files = [topic.demo, ...(topic.extraFiles ?? [])]

  return (
    <article className="topic">
      <header className="topic-header">
        <div className="topic-section-name">{topic.sectionTitle}</div>
        <h1>{topic.title}</h1>
      </header>

      <div className="topic-grid-2">
        <InfoCard step={1} title="Concept">
          <Paragraphs text={topic.concept} />
        </InfoCard>
        <InfoCard step={2} title="Why React needs it">
          <Paragraphs text={topic.why} />
        </InfoCard>
      </div>

      <div className="lab">
        <InfoCard step={3} title="Example code">
          <CodeViewer files={files} />
        </InfoCard>

        <div className="lab-demo">
          <InfoCard step={4} title="Try it">
            <p className="try-it-note">
              <RichText text={topic.tryIt} />
            </p>
            <DemoFrame>{Demo ? <Demo /> : <p className="error-text">Demo not found: {topic.demo}</p>}</DemoFrame>
            <p className="expected-note">
              <strong>Expected: </strong>
              <RichText text={topic.expected} />
            </p>
          </InfoCard>
        </div>
      </div>

      <div className="topic-grid-3">
        <InfoCard step={5} title="Under the hood">
          <Paragraphs text={topic.underTheHood} />
        </InfoCard>
        <InfoCard step={6} title="When to use">
          <BulletList items={topic.whenToUse} />
        </InfoCard>
        <InfoCard step={7} title="Common mistakes">
          <BulletList items={topic.mistakes} className="mistakes" />
        </InfoCard>
      </div>

      <nav className="pager">
        {previousTopic && (
          <a href={`#${previousTopic.id}`}>
            <small>← Previous</small>
            {previousTopic.title}
          </a>
        )}
        {nextTopic && (
          <a href={`#${nextTopic.id}`} className="next">
            <small>Next →</small>
            {nextTopic.title}
          </a>
        )}
      </nav>
    </article>
  )
}

function InfoCard({ step, title, children }) {
  return (
    <section className="card">
      <h2 className="card-title">
        <span className="step-number">{step}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

// A text field can be a single string or an array of paragraphs.
function Paragraphs({ text }) {
  const paragraphs = Array.isArray(text) ? text : [text]
  return paragraphs.map((paragraph, index) => (
    <p key={index}>
      <RichText text={paragraph} />
    </p>
  ))
}

function BulletList({ items, className }) {
  return (
    <ul className={className}>
      {items.map((item, index) => (
        <li key={index}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  )
}
