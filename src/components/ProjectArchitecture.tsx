import { useId, useState, type CSSProperties } from 'react'
import type { ProjectArchitecture } from '../caseStudyContent.ts'
import { technologyLogos, type TechnologyName } from '../technologies.ts'

function ComponentIcon({ technology, id }: { technology: string; id: string }) {
  const name = technology.split(' · ')[0] as TechnologyName
  const logo = technologyLogos[name]
  if (logo) return <img className={'disc' in logo ? 'technology-logo-disc' : logo.invert ? 'technology-logo-invert' : 'technology-logo'} src={`/technology/${logo.file}`} alt="" width="22" height="22" loading="lazy" />
  const path = id === 'browser'
    ? 'M3 5h18v12H3zM8 21h8M12 17v4M3 9h18'
    : id === 'payments' ? 'M3 6h18v12H3zM3 10h18M6 14h4' : 'M3 5h18v14H3zM3 6l9 7 9-7'
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
}

function position(index: number, mobile: boolean) {
  return mobile
    ? { x: index % 2 ? 300 : 100, y: Math.floor(index / 2) * 160 + 80 }
    : { x: index % 3 * 200 + 100, y: index < 3 ? 64 : 256 }
}

function connectionPath(fromIndex: number, toIndex: number, mobile: boolean) {
  const from = position(fromIndex, mobile), to = position(toIndex, mobile)
  if (from.y === to.y) {
    const direction = Math.sign(to.x - from.x)
    const halfWidth = 88
    return `M ${from.x + direction * halfWidth} ${from.y} H ${to.x - direction * halfWidth}`
  }
  if (mobile) {
    // Use the central gutter, keeping connections clear of all six buttons.
    const start = from.x < 200 ? from.x + 88 : from.x - 88
    const end = to.x < 200 ? to.x + 88 : to.x - 88
    return `M ${start} ${from.y} H 200 V ${to.y} H ${end}`
  }
  const lane = fromIndex === 0 ? 176 : 152
  return `M ${from.x} ${from.y + 46} V ${lane} H ${to.x} V ${to.y - 46}`
}

export default function ProjectArchitecture({ architecture }: { architecture: ProjectArchitecture }) {
  const id = useId()
  const [selected, setSelected] = useState(architecture.nodes[0].id)
  const [pulse, setPulse] = useState(0)
  const current = architecture.nodes.find((node) => node.id === selected)!
  const connections = architecture.edges.filter((edge) => edge.from === selected || edge.to === selected)

  return (
    <div className="case-architecture">
      <p className="case-architecture-instruction">Select a component to explore its responsibility. This is an implementation diagram, not live monitoring.</p>
      <div className="architecture-canvas" role="group" aria-label="Architecture components">
        {[false, true].map((mobile) => (
          <svg key={`${mobile}-${pulse}`} className={mobile ? 'architecture-lines architecture-lines-mobile' : 'architecture-lines architecture-lines-desktop'} viewBox={mobile ? '0 0 400 480' : '0 0 600 320'} preserveAspectRatio="none" aria-hidden="true">
            <defs><marker id={`${id}-${mobile}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1l8 4-8 4" fill="none" stroke="context-stroke" strokeWidth="1.5" /></marker></defs>
            {architecture.edges.map((edge) => {
              const path = connectionPath(architecture.nodes.findIndex((node) => node.id === edge.from), architecture.nodes.findIndex((node) => node.id === edge.to), mobile)
              const active = edge.from === selected || edge.to === selected
              return (
                <g key={`${edge.from}-${edge.to}`} className={active ? 'architecture-connection is-active' : 'architecture-connection'}>
                  <path d={path} markerEnd={`url(#${id}-${mobile}-arrow)`} />
                  {active && pulse > 0 && <path className="architecture-pulse" d={path} pathLength="100" />}
                </g>
              )
            })}
          </svg>
        ))}
        {architecture.nodes.map((node, index) => {
          const desktop = position(index, false), mobile = position(index, true)
          const style = {
            '--node-x': `${desktop.x / 600 * 100}%`, '--node-y': `${desktop.y / 320 * 100}%`,
            '--node-mobile-x': `${mobile.x / 400 * 100}%`, '--node-mobile-y': `${mobile.y / 480 * 100}%`,
          } as CSSProperties
          return (
            <button key={node.id} type="button" className="architecture-node" style={style} aria-pressed={node.id === selected} aria-controls={`${id}-details`} onClick={() => {
              if (node.id === selected) return
              setSelected(node.id)
              setPulse((value) => value + 1)
            }}>
              <ComponentIcon technology={node.technology} id={node.id} />
              <strong>{node.name}</strong><span>{node.technology}</span>
            </button>
          )
        })}
      </div>
      <div id={`${id}-details`} className="architecture-detail" aria-live="polite" aria-atomic="true">
        <h4>{current.name}</h4><p>{current.responsibility}</p>
        <ul>{connections.map((edge) => {
          const from = architecture.nodes.find((node) => node.id === edge.from)!
          const to = architecture.nodes.find((node) => node.id === edge.to)!
          return <li key={`${edge.from}-${edge.to}`}>{from.name} → {to.name}<span>{edge.label}</span></li>
        })}</ul>
      </div>
    </div>
  )
}
