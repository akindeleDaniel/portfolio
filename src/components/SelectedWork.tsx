import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { projects, projectsSection } from '../content.ts'
import { readProjectSlug } from '../projectExperience.ts'
import { useProjectActivation } from '../useProjectActivation.ts'
import ProjectCard from './ProjectCard.tsx'

export default function SelectedWork() {
  const section = useRef<HTMLElement>(null)
  const active = useProjectActivation(section)
  const location = useLocation()
  const pinned = readProjectSlug(location.search)
  const theme = pinned ?? active

  useEffect(() => {
    if (theme) document.documentElement.dataset.project = theme
    else delete document.documentElement.dataset.project
  }, [theme])

  useEffect(
    () => () => {
      delete document.documentElement.dataset.project
    },
    [],
  )

  return (
    <section
      ref={section}
      id="projects"
      className="section container selected-work"
      aria-labelledby="selected-work-title"
    >
      <div className="project-atmosphere" aria-hidden="true">
        <div className="project-atmosphere-techagrobridge" />
      </div>
      <div className="work-heading">
        <h2 id="selected-work-title">{projectsSection.title}</h2>
        <p className="muted">{projectsSection.intro}</p>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} active={theme === project.slug} />
        ))}
      </div>
    </section>
  )
}
