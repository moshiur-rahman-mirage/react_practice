import { useState } from 'react'

// Two example folder structures, described as plain data
const typicalApp = {
  name: 'src',
  info: 'All application code lives here.',
  children: [
    { name: 'main.jsx', info: 'Entry point. Mounts <App /> into the #root element of index.html.' },
    { name: 'App.jsx', info: 'Root component: the overall layout and routes.' },
    {
      name: 'components',
      info: 'Reusable UI pieces with no page-specific logic, used across many pages.',
      children: [
        { name: 'Button.jsx', info: 'Generic button with variants (primary, danger…).' },
        { name: 'Modal.jsx', info: 'Generic modal (uses a portal).' },
        { name: 'ProductCard.jsx', info: 'Displays one product. Receives data via props.' },
      ],
    },
    {
      name: 'pages',
      info: 'One component per screen/route. Pages combine components, hooks and API calls.',
      children: [
        { name: 'HomePage.jsx', info: 'The "/" route.' },
        { name: 'ProductPage.jsx', info: 'The "/products/:id" route.' },
      ],
    },
    {
      name: 'hooks',
      info: 'Custom hooks: reusable stateful logic shared by components.',
      children: [
        { name: 'useProducts.js', info: 'Loads products and tracks loading/error state.' },
        { name: 'useLocalStorage.js', info: 'useState that also saves to localStorage.' },
      ],
    },
    {
      name: 'api',
      info: 'Functions that talk to the server. Components never call fetch() directly.',
      children: [{ name: 'productsApi.js', info: 'getProducts(), getProduct(id), …' }],
    },
    {
      name: 'context',
      info: 'Context providers for app-wide data (current user, theme, cart).',
      children: [{ name: 'CartContext.jsx', info: 'Provides the cart to any component that needs it.' }],
    },
    {
      name: 'utils',
      info: 'Plain JavaScript helpers with no React (formatting, calculations). Easy to test.',
      children: [{ name: 'formatPrice.js', info: 'formatPrice(12.5) → "$12.50"' }],
    },
  ],
}

const thisLab = {
  name: 'src',
  info: 'The code of this learning lab.',
  children: [
    { name: 'main.jsx', info: 'Entry point (with StrictMode).' },
    { name: 'App.jsx', info: 'Sidebar + the current topic page.' },
    { name: 'layout', info: 'The dashboard UI: Sidebar, TopicPage, CodeViewer, DemoFrame…', children: [] },
    { name: 'topics', info: 'The text of every topic, one file per section. Pure data.', children: [] },
    { name: 'demos', info: 'One small file per live demo — the code you see on each page.', children: [] },
    { name: 'hooks', info: 'useHashRoute: a tiny router based on the URL hash.', children: [] },
    { name: 'demoFiles.js', info: 'Loads every demo and its source code using Vite\'s import.meta.glob.' },
    { name: 'styles.css', info: 'All styles, including small helper classes used by the demos.' },
  ],
}

// A recursive component: a folder renders TreeNodes for its children
function TreeNode({ node, selected, onSelect, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(depth === 0)
  const isFolder = Array.isArray(node.children)

  function handleClick() {
    onSelect(node)
    if (isFolder) setIsOpen(!isOpen)
  }

  return (
    <li>
      <button
        className="btn btn-small"
        style={{ border: 'none', background: selected === node ? 'var(--accent-soft)' : 'transparent' }}
        onClick={handleClick}
      >
        {isFolder ? (isOpen ? '📂' : '📁') : '📄'} {node.name}
      </button>
      {isFolder && isOpen && node.children.length > 0 && (
        <ul style={{ listStyle: 'none', paddingLeft: 20, margin: 0 }}>
          {node.children.map((child) => (
            <TreeNode key={child.name} node={child} selected={selected} onSelect={onSelect} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function FolderStructureDemo() {
  const [tree, setTree] = useState(typicalApp)
  const [selected, setSelected] = useState(typicalApp)

  function showTree(newTree) {
    setTree(newTree)
    setSelected(newTree)
  }

  return (
    <div className="stack">
      <div className="row">
        <button className={`btn ${tree === typicalApp ? 'btn-primary' : ''}`} onClick={() => showTree(typicalApp)}>
          Typical app
        </button>
        <button className={`btn ${tree === thisLab ? 'btn-primary' : ''}`} onClick={() => showTree(thisLab)}>
          This lab
        </button>
      </div>

      {/* A different key per tree: switching trees starts with fresh open/closed folders */}
      <ul className="box" style={{ listStyle: 'none', margin: 0, paddingLeft: 8 }}>
        <TreeNode key={tree === typicalApp ? 'typical' : 'lab'} node={tree} selected={selected} onSelect={setSelected} />
      </ul>

      <div className="box box-good">
        <strong>{selected.name}</strong>
        <p style={{ margin: 0 }}>{selected.info}</p>
      </div>
    </div>
  )
}
