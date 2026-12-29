import { useEffect, useLayoutEffect, useReducer, useRef, useState, type RefObject } from 'react'
import { developerConsole as copy } from '../content.ts'
import { consoleReducer, createConsoleState, executeConsoleCommand } from '../developerConsole.ts'
import '../developerConsole.css'

type Props = { returnFocus: RefObject<HTMLButtonElement | null>; onClose: () => void }

export default function DeveloperConsole({ returnFocus, onClose }: Props) {
  const [session, dispatch] = useReducer(consoleReducer, copy, createConsoleState)
  const [closing, setClosing] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const output = useRef<HTMLDivElement>(null)
  const closingRef = useRef(false)
  const completed = useRef(false)
  const closeTimer = useRef<number | undefined>(undefined)

  const finishClose = () => {
    if (completed.current) return
    completed.current = true
    onClose()
  }
  const requestClose = () => {
    if (closingRef.current) return
    closingRef.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishClose()
      return
    }
    setClosing(true)
    // Native close waits for the CSS exit; this fallback covers missing events.
    closeTimer.current = window.setTimeout(finishClose, 200)
  }

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    const trigger = returnFocus.current
    const overflow = document.body.style.overflow
    const paddingRight = document.body.style.paddingRight
    const gutter = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
    const padding = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0
    document.body.style.paddingRight = `${padding + gutter}px`
    document.body.style.overflow = 'hidden'
    element.showModal()
    input.current?.focus({ preventScroll: true })
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => {
      if (motion.matches && closingRef.current && !completed.current) {
        completed.current = true
        onClose()
      }
    }
    motion.addEventListener('change', updateMotion)
    return () => {
      window.clearTimeout(closeTimer.current)
      motion.removeEventListener('change', updateMotion)
      element.close()
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [returnFocus, onClose])

  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight
  }, [session.entries])

  return (
    <dialog
      ref={dialog}
      id="developer-console"
      className="developer-console"
      data-closing={closing || undefined}
      aria-labelledby="developer-console-title"
      aria-describedby="developer-console-instructions"
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onAnimationEnd={(event) => {
        if (
          event.target === event.currentTarget &&
          event.animationName === 'developer-console-close'
        ) {
          finishClose()
        }
      }}
    >
      <header className="console-header">
        <h2 id="developer-console-title">{copy.title}</h2>
        <button
          type="button"
          className="console-close"
          onClick={requestClose}
          disabled={closing}
          aria-label={copy.closeLabel}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>
      <div
        ref={output}
        className="console-output"
        role="log"
        aria-label={copy.outputLabel}
        aria-live="polite"
        aria-relevant="additions"
        tabIndex={0}
      >
        {session.entries.map((entry) => (
          <div className="console-entry" key={entry.id}>
            {entry.command !== null && (
              <p className="console-command">
                <span aria-hidden="true">$ </span>
                {entry.command}
              </p>
            )}
            {entry.lines.map((line, index) => (
              <p key={index}>
                {line.href ? (
                  <a
                    href={line.href}
                    target={line.href.startsWith('https:') ? '_blank' : undefined}
                    rel={line.href.startsWith('https:') ? 'noopener noreferrer' : undefined}
                  >
                    {line.text}
                  </a>
                ) : (
                  line.text || '\u00a0'
                )}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p className="sr-only" role="status">
        {session.status}
      </p>
      <form
        className="console-prompt"
        onSubmit={(event) => {
          event.preventDefault()
          if (closingRef.current) return
          const result = executeConsoleCommand(session.input, copy)
          if (result.action === 'exit') {
            requestClose()
            return
          }
          dispatch({ type: 'submit', result, clearedMessage: copy.cleared })
          input.current?.focus({ preventScroll: true })
        }}
      >
        <span className="console-prompt-label" aria-hidden="true">
          {copy.prompt}
          <span> $</span>
        </span>
        <label className="sr-only" htmlFor="developer-console-input">
          {copy.inputLabel}
        </label>
        <div className="console-input-wrap">
          <input
            ref={input}
            id="developer-console-input"
            value={session.input}
            disabled={closing}
            placeholder=" "
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            maxLength={160}
            enterKeyHint="send"
            aria-describedby="developer-console-instructions"
            onChange={(event) => dispatch({ type: 'input', value: event.target.value })}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) {
                if (event.key === 'Enter') event.preventDefault()
                return
              }
              if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault()
                dispatch({ type: 'history', direction: event.key === 'ArrowUp' ? 'up' : 'down' })
              }
            }}
          />
          <span className="console-cursor" aria-hidden="true" />
        </div>
        <button type="submit" className="console-run" disabled={closing}>
          {copy.runLabel}
        </button>
      </form>
      <p className="console-instructions" id="developer-console-instructions">
        {copy.instructions}
      </p>
    </dialog>
  )
}
