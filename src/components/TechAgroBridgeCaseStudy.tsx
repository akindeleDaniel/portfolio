import type { Project } from '../content.ts'
import { caseStudyDetails } from '../caseStudyContent.ts'
import { techAgroBridge } from '../techAgroBridgeContent.ts'
import CaseStudyIntroduction from './CaseStudyIntroduction.tsx'
import TechnologyStack from './TechnologyStack.tsx'
import ProjectArchitecture from './ProjectArchitecture.tsx'
import ProjectWorkflow from './ProjectWorkflow.tsx'

export default function TechAgroBridgeCaseStudy({ project }: { project: Project }) {
  return (
    <article className="case-study-body">
      <CaseStudyIntroduction project={project} />
      <p className="case-study-standfirst">{techAgroBridge.tagline}</p>
      <p className="case-study-notice">{techAgroBridge.notice}</p>
      <section className="case-study-section">
        <h3>Built with</h3>
        <TechnologyStack items={caseStudyDetails.techagrobridge.technologies} />
        <p>
          Local state: Zustand. Device persistence: AsyncStorage. Forms: React Hook Form. Styling:
          NativeWind with Tailwind CSS. Motion: React Native Reanimated.
        </p>
      </section>
      {techAgroBridge.sections.map((section) => (
        <section key={section.title} className="case-study-section">
          <h3>{section.title}</h3>
          {section.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {section.title === 'Collection, batch management and traceability' && (
            <ProjectWorkflow slug="techagrobridge" />
          )}
          {section.title === 'Architecture and local data' && (
            <ProjectArchitecture architecture={caseStudyDetails.techagrobridge.architecture} />
          )}
        </section>
      ))}
    </article>
  )
}
