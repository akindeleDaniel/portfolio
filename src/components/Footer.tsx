import { useCallback, useRef, useState } from 'react'
import { developerConsole, footer, links } from '../content.ts'
import DeveloperConsole from './DeveloperConsole.tsx'

export default function Footer() {
  const [consoleOpen, setConsoleOpen] = useState(false)
  const consoleTrigger = useRef<HTMLButtonElement>(null)
  const closeConsole = useCallback(() => setConsoleOpen(false), [])
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>{footer.text}</p>
        <ul className="footer-links">
          <li>
            <a href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}`}>Email</a>
          </li>
          <li>
            <button
              ref={consoleTrigger}
              className="console-trigger"
              type="button"
              onClick={() => setConsoleOpen(true)}
              aria-label={developerConsole.openLabel}
              title={developerConsole.openLabel}
              aria-haspopup="dialog"
              aria-expanded={consoleOpen}
              aria-controls={consoleOpen ? 'developer-console' : undefined}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6l5 5-5 5M13 17h7" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
      {consoleOpen && <DeveloperConsole returnFocus={consoleTrigger} onClose={closeConsole} />}
    </footer>
  )
}
