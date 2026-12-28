import { caseStudyDetails } from '../caseStudyContent.ts'
import ProjectBrand from './ProjectBrand.tsx'
import { caseStudyUi, type Project } from '../content.ts'
import ExpoBuildLink from './ExpoBuildLink.tsx'

export default function CaseStudyIntroduction({ project }: { project: Project }) {
  const details = caseStudyDetails[project.slug]
  return (
    <header className="case-study-intro">
      <div className="case-study-intro-copy">
        <h2>
          <span className="sr-only">{project.name}</span>
          <ProjectBrand slug={project.slug} />
        </h2>
        <p className="case-study-deck">{details.purpose}</p>
        <dl className="case-study-meta">
          <div>
            <dt>My role</dt>
            <dd>{details.role}</dd>
          </div>
          <div>
            <dt>Project status</dt>
            <dd>{project.label}</dd>
          </div>
        </dl>
        {(project.liveUrl || project.codeUrl || project.expoBuild) && (
          <div className="actions">
            {project.expoBuild && <ExpoBuildLink build={project.expoBuild} />}
            {project.liveUrl && (
              <a href={project.liveUrl} className="button" target="_blank" rel="noreferrer">
                {caseStudyUi.liveLabel}
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                className="button button-ghost"
                target="_blank"
                rel="noreferrer"
              >
                View source on GitHub
              </a>
            )}
          </div>
        )}
      </div>
      {project.image && (
        <figure className="case-study-showcase">
          <img
            src={project.image.src}
            srcSet={project.image.srcSet}
            sizes="(min-width: 64rem) 490px, (min-width: 48rem) 45vw, 100vw"
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            decoding="async"
          />
        </figure>
      )}
    </header>
  )
}
