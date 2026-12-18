// All learning sections, in the order they appear in the sidebar.
// Each section file holds the text for its topics and points to a demo file in src/demos.
import fundamentals from './fundamentals.js'
import state from './state.js'
import hooks from './hooks.js'
import lifecycle from './lifecycle.js'
import forms from './forms.js'
import advanced from './advanced.js'
import architecture from './architecture.js'

export const sections = [fundamentals, state, hooks, lifecycle, forms, advanced, architecture]

// A flat list of every topic, each tagged with its section title (handy for prev/next links)
export const allTopics = sections.flatMap((section) =>
  section.topics.map((topic) => ({ ...topic, sectionTitle: section.title })),
)
