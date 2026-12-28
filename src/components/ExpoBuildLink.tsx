import type { Project } from '../content.ts'

export default function ExpoBuildLink({ build }: { build: NonNullable<Project['expoBuild']> }) {
  return (
    <a href={build.url} className="button" target="_blank" rel="noopener noreferrer">
      <img src="/technology/expo.svg" className="expo-build-logo" alt="" width={18} height={18} />
      {build.label}
    </a>
  )
}
