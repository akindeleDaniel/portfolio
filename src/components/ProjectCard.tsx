import { Link, useLocation } from 'react-router-dom'
import { caseStudyUi, type Project } from '../content.ts'
import { projectHref } from '../projectExperience.ts'
import ProjectBrand from './ProjectBrand.tsx'
import ExpoBuildLink from './ExpoBuildLink.tsx'

type Props = {
  project: Project
  active: boolean
}

export default function ProjectCard({ project, active }: Props) {
  const location = useLocation()
  const caseStudyHref = projectHref(location.search, project.slug)
  return (
    <article
      className="project"
      data-project={project.slug}
      data-active={active || undefined}
      aria-labelledby={`project-title-${project.slug}`}
    >
      {project.image && (
        <Link
          to={caseStudyHref}
          state={{ projectOverlay: true }}
          className="project-image"
          aria-haspopup="dialog"
          aria-label={`${caseStudyUi.openLabel}: ${project.name}`}
        >
          <img
            src={project.image.src}
            srcSet={project.image.srcSet}
            sizes="(min-width: 78rem) 360px, (min-width: 56rem) 46vw, (min-width: 40rem) calc(46vw - 12px), 100vw"
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
          />
        </Link>
      )}
      <div className="project-copy">
        <h3 id={`project-title-${project.slug}`}>
          <ProjectBrand slug={project.slug} iconOnly />
          {project.name}
        </h3>
        {project.label && <p className="project-status">{project.label}</p>}
        <p>{project.summary}</p>
        <div className="project-actions">
          {project.expoBuild && <ExpoBuildLink build={project.expoBuild} />}
          {project.liveUrl && (
            <a href={project.liveUrl} className="button" target="_blank" rel="noreferrer">
              {caseStudyUi.liveLabel}
            </a>
          )}
          <Link
            id={`case-study-${project.slug}`}
            to={caseStudyHref}
            state={{ projectOverlay: true }}
            className="project-case-link"
            aria-haspopup="dialog"
          >
            {caseStudyUi.openLabel}
            <span className="sr-only">: {project.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
