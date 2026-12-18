// Loads every demo and its source code, so each topic can show
// the live component AND the exact code that powers it.
//
// import.meta.glob is a Vite feature that imports many files at once.

// 1. Demo components (only files ending in "Demo.jsx")
const demoModules = import.meta.glob('./demos/**/*Demo.jsx', { eager: true })

// 2. The raw text of every file in src/demos (shown in the code viewer)
const sourceFiles = import.meta.glob('./demos/**/*.{js,jsx}', {
  eager: true,
  query: '?raw',
  import: 'default',
})

// path is relative to src/demos, e.g. "hooks/UseStateDemo.jsx"
export function getDemoComponent(path) {
  return demoModules[`./demos/${path}`]?.default
}

export function getSourceCode(path) {
  return sourceFiles[`./demos/${path}`] ?? `// File not found: src/demos/${path}`
}
