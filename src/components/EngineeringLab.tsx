import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { engineeringCategories, engineeringTools } from '../engineeringLabContent.ts'
import { projects } from '../content.ts'
import { projectHref } from '../projectExperience.ts'
import { technologyLogos, type TechnologyName } from '../technologies.ts'
import '../engineeringLab.css'
import { useAutoSequence } from '../useAutoSequence.ts'
import PlaybackControls from './PlaybackControls.tsx'
import { categoryScrollLeft } from '../mobileNavigation.ts'

function ToolLogo({ name }: { name?: TechnologyName }) {
  if (!name) return null
  const logo = technologyLogos[name]
  const className = 'disc' in logo ? 'lab-logo-disc' : logo.invert ? 'lab-logo-invert' : undefined
  return (
    <img
      src={`/technology/${logo.file}`}
      className={className}
      data-technology={name}
      alt=""
      width="24"
      height="24"
      loading="lazy"
    />
  )
}

export default function EngineeringLab() {
  const location = useLocation()
  const flowFigure = useRef<HTMLElement>(null)
  const flow = useAutoSequence(flowFigure, 5, 1600)
  const flowPath = [0, 1, 2, 1, 0]
  const [category, setCategory] = useState(engineeringCategories[0].name)
  const [selected, setSelected] = useState('React')
  const [preview, setPreview] = useState<string | null>(null)
  const [frontend, setFrontend] = useState<'React' | 'Next.js'>('React')
  const pendingFocus = useRef<string | null>(null)
  const categories = useRef<HTMLDivElement>(null)
  const categoryIndicator = useRef<HTMLSpanElement>(null)
  const toolButtons = useRef(new Map<string, HTMLButtonElement>())
  const active = engineeringTools.find((tool) => tool.name === (preview ?? selected))!

  useLayoutEffect(() => {
    const track = categories.current
    const indicator = categoryIndicator.current
    if (!track || !indicator) return
    let mounted = true
    const update = () => {
      if (!mounted) return
      const tab = track.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
      if (!tab) return
      if (window.matchMedia('(max-width: 39.99rem)').matches) {
        track.scrollTo({
          left: categoryScrollLeft(
            track.scrollLeft,
            track.clientWidth,
            tab.offsetLeft,
            tab.offsetWidth,
          ),
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
        })
      }
      indicator.style.width = `${tab.offsetWidth}px`
      indicator.style.height = `${tab.offsetHeight}px`
      indicator.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`
      indicator.dataset.ready = 'true'
    }
    update()
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    resize?.observe(track)
    track.querySelectorAll('button').forEach((tab) => resize?.observe(tab))
    window.addEventListener('resize', update)
    void document.fonts?.ready.then(update)
    return () => {
      mounted = false
      resize?.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [category])

  useEffect(() => {
    if (!pendingFocus.current) return
    toolButtons.current.get(pendingFocus.current)?.focus({ preventScroll: true })
    pendingFocus.current = null
  }, [category, selected])

  function selectTool(name: string, focus = false) {
    flow.pause()
    const group = engineeringCategories.find((item) =>
      item.tools.some((tool) => tool.name === name),
    )!
    setCategory(group.name)
    setSelected(name)
    setPreview(null)
    if (name === 'React' || name === 'Next.js') setFrontend(name)
    if (focus) {
      if (selected === name && category === group.name)
        toolButtons.current.get(name)?.focus({ preventScroll: true })
      else pendingFocus.current = name
    }
  }

  return (
    <section id="skills" className="engineering-lab" aria-labelledby="lab-heading">
      <header className="lab-heading">
        <h2 id="lab-heading">Under the hood.</h2>
        <p>Explore the tools behind my projects, and how they work together.</p>
      </header>

      <div
        ref={categories}
        className="lab-categories"
        role="group"
        aria-label="Technology categories"
      >
        {engineeringCategories.map((group) => (
          <button
            key={group.name}
            type="button"
            aria-pressed={category === group.name}
            aria-controls="lab-tools"
            onFocus={flow.pause}
            onClick={() => selectTool(group.tools[0].name)}
          >
            {group.name}
          </button>
        ))}
        <span ref={categoryIndicator} className="lab-category-indicator" aria-hidden="true" />
      </div>

      <div className="lab-workspace">
        <div className="lab-explorer">
          <div
            id="lab-tools"
            className="lab-tool-groups"
            onPointerLeave={() => setPreview(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null)
            }}
          >
            {engineeringCategories.map((group) => (
              <div
                key={group.name}
                className="lab-tool-group"
                aria-hidden={category !== group.name}
                inert={category !== group.name}
              >
                <p className="lab-category-context">{group.context}</p>
                <div className="lab-tools" role="group" aria-label={group.name}>
                  {group.tools.map((tool) => (
                    <button
                      key={tool.name}
                      ref={(element) => {
                        if (element) toolButtons.current.set(tool.name, element)
                        else toolButtons.current.delete(tool.name)
                      }}
                      type="button"
                      aria-pressed={selected === tool.name}
                      aria-controls="lab-details"
                      data-preview={active.name === tool.name || undefined}
                      data-related={
                        active.related.some((connection) => connection.name === tool.name) ||
                        undefined
                      }
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') {
                          flow.pause()
                          setPreview(tool.name)
                        }
                      }}
                      onFocus={() => {
                        flow.pause()
                        setPreview(tool.name)
                      }}
                      onClick={() => selectTool(tool.name)}
                    >
                      <ToolLogo name={tool.logo} />
                      <span>{tool.name}</span>
                      <svg
                        className="interaction-cue"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d={selected === tool.name ? 'm5 12 4 4L19 6' : 'm9 6 6 6-6 6'} />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="lab-hint">
            <span className="lab-pointer-hint">
              Hover or focus to explore. Select to keep a tool open.
            </span>
            <span className="lab-touch-hint">
              Swipe the categories. Tap a technology to see its details below.
            </span>{' '}
            Connected tools have a dotted border.
          </p>
        </div>

        <div id="lab-details" className="lab-details" role="region" aria-label="Technology details">
          {engineeringTools.map((tool) => (
            <article
              key={tool.name}
              className="lab-tool-detail"
              aria-hidden={active.name !== tool.name}
              inert={active.name !== tool.name}
            >
              <h3>
                <ToolLogo name={tool.logo} />
                {tool.name}
              </h3>
              <p className="lab-purpose">{tool.purpose}</p>
              <h4>How I use it</h4>
              <p>{tool.usage}</p>
              <h4>In my projects</h4>
              <ul className="lab-projects">
                {tool.projects.map((slug) => {
                  const project = projects.find((item) => item.slug === slug)!
                  return (
                    <li key={slug}>
                      <Link
                        to={projectHref(location.search, slug)}
                        state={{ projectOverlay: true }}
                        aria-haspopup="dialog"
                      >
                        {project.name}
                        <span className="sr-only"> case study</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <h4>Works with</h4>
              <ul className="lab-connections">
                {tool.related.map((connection) => (
                  <li key={connection.name}>
                    <button type="button" onClick={() => selectTool(connection.name, true)}>
                      {connection.name}
                    </button>
                    <span>{connection.reason}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <figure
          ref={flowFigure}
          className="lab-flow"
          data-running={flow.running || undefined}
          data-direction={flow.index > 2 ? 'response' : 'request'}
        >
          <figcaption>One request, connected tools</figcaption>
          <PlaybackControls
            label="illustrative request flow"
            playing={flow.playing}
            reduced={flow.reduced}
            onToggle={flow.toggle}
            onRestart={flow.restart}
          />
          <div className="lab-flow-path" role="group" aria-label="Illustrative request path">
            {[
              { name: frontend, label: 'Interface' },
              { name: 'Express', label: 'API rules' },
              { name: 'PostgreSQL', label: 'Data via Prisma' },
            ].map((step, index) => (
              <button
                key={step.label}
                type="button"
                data-active={active.name === step.name || undefined}
                data-flow-active={flowPath[flow.index] === index || undefined}
                onFocus={flow.pause}
                aria-pressed={selected === step.name}
                onClick={() => selectTool(step.name, true)}
              >
                <ToolLogo name={step.name as TechnologyName} />
                <strong>{step.name}</strong>
                <span>{step.label}</span>
              </button>
            ))}
          </div>
          <p className="lab-flow-desktop-copy">
            Request → API → data. The response returns to the interface.
          </p>
          <p className="lab-flow-desktop-copy">
            Illustrative path; no live requests. Choose React or Next.js above to explore each
            frontend approach.
          </p>
          <p className="lab-flow-mobile-copy">
            Illustrative flow; no live requests. Responses return to the interface.
          </p>
        </figure>
      </div>
      <p className="sr-only" role="status">
        Selected technology: {selected}.
      </p>
    </section>
  )
}
