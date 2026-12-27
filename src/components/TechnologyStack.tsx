import { technologyLogos, type TechnologyName } from '../technologies.ts'

export default function TechnologyStack({ items }: { items: readonly TechnologyName[] }) {
  return (
    <ul className="case-technology-grid" aria-label="Technology stack">
      {items.map((name) => {
        const logo = technologyLogos[name]
        const presentation =
          'disc' in logo
            ? 'technology-logo-disc'
            : logo.invert
              ? 'technology-logo-invert'
              : undefined
        return (
          <li key={name}>
            <img
              src={`/technology/${logo.file}`}
              className={presentation}
              alt=""
              width={26}
              height={26}
              loading="lazy"
            />
            <span>{name}</span>
          </li>
        )
      })}
    </ul>
  )
}
