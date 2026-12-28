import type { Project } from '../content.ts'

export default function ExpoBuildLink({ build }: { build: NonNullable<Project['expoBuild']> }) {
  return (
    <a href={build.url} className="button" target="_blank" rel="noopener noreferrer">
      {build.label}
    </a>
  )
}
