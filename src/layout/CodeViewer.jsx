import { useState } from 'react'
import { getSourceCode } from '../demoFiles.js'

// Shows the source of one or more files, with a tab per file.
export default function CodeViewer({ files }) {
  const [activeFile, setActiveFile] = useState(files[0])
  const [copied, setCopied] = useState(false)
  const code = getSourceCode(activeFile)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard access can be blocked by the browser; selecting the text still works
    }
  }

  return (
    <div className="code-viewer">
      <div className="code-tabs">
        {files.map((file) => (
          <button
            key={file}
            className={`code-tab ${file === activeFile ? 'active' : ''}`}
            onClick={() => setActiveFile(file)}
          >
            {file.split('/').pop()}
          </button>
        ))}
        <button className="code-tab code-copy" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="code-path">src/demos/{activeFile}</div>
      <pre className="code-pre">
        <code>
          {code.split('\n').map((line, index) => (
            <span key={index} className={`code-line ${isComment(line) ? 'comment' : ''}`}>
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

// Very small "syntax highlighting": dim lines that are only a comment.
function isComment(line) {
  const trimmed = line.trim()
  return trimmed.startsWith('//') || trimmed.startsWith('{/*') || trimmed.startsWith('/*') || trimmed.startsWith('*')
}
