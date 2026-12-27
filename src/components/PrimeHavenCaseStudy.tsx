import { primeHaven, type Project } from '../content.ts'
import { caseStudyDetails } from '../caseStudyContent.ts'
import CaseStudyIntroduction from './CaseStudyIntroduction.tsx'
import TechnologyStack from './TechnologyStack.tsx'
import ProjectArchitecture from './ProjectArchitecture.tsx'
import ProjectWorkflow from './ProjectWorkflow.tsx'

export default function PrimeHavenCaseStudy({ project }: { project: Project }) {
  return (
    <article className="case-study-body">
      <CaseStudyIntroduction project={project} />
      <p className="case-study-standfirst">{primeHaven.tagline}</p>
      <p className="case-study-notice">{primeHaven.notice}</p>
      <section className="case-study-section">
        <h3>Built with</h3>
        <TechnologyStack items={caseStudyDetails['prime-haven'].technologies} />
      </section>
      {primeHaven.sections.map((section) => (
        <div key={section.title}>
          <section className="case-study-section">
            <h3>{section.title}</h3>
            {section.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {section.title === 'How the system fits together' && (
              <ProjectArchitecture architecture={caseStudyDetails['prime-haven'].architecture} />
            )}
          </section>
          {section.title === 'The problem I explored' && (
            <section className="case-study-section">
              <h3>The connected solution</h3>
              <p>
                One implementation connects the public catalogue to the staff work behind it:
                preparing a draft, submitting it for review, publishing an eligible listing and
                recording the inquiries it receives. The backend keeps those boundaries
                authoritative across both portals.
              </p>
            </section>
          )}
          {section.title === 'A controlled listing lifecycle' && (
            <ProjectWorkflow slug="prime-haven" />
          )}
        </div>
      ))}
    </article>
  )
}
