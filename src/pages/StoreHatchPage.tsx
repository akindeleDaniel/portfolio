import { useState } from 'react'
import { caseStudyUi, links, storehatch as s, type Project } from '../content.ts'
import { caseStudyDetails } from '../caseStudyContent.ts'
import CaseStudyIntroduction from '../components/CaseStudyIntroduction.tsx'
import ProjectArchitecture from '../components/ProjectArchitecture.tsx'
import TechnologyStack from '../components/TechnologyStack.tsx'
import ProjectWorkflow from '../components/ProjectWorkflow.tsx'

export default function StoreHatchPage({ project }: { project: Project }) {
  const [videoRequested, setVideoRequested] = useState(false)

  return (
    <article className="case-study-body">
      <CaseStudyIntroduction project={project} />
      <p className="case-study-standfirst">{s.tagline}</p>
      <p className="case-study-private">{s.privateNote}</p>
      <section className="case-study-section">
        <h3>{s.problem.title}</h3>
        <p>{s.problem.text}</p>
      </section>
      <section className="case-study-section">
        <h3>The solution</h3>
        {s.overview.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>
      <ProjectWorkflow slug="storehatch" />
      <section className="case-study-section">
        <h3>Built with</h3>
        <TechnologyStack items={caseStudyDetails.storehatch.technologies} />
        <p className="case-study-integrations">
          Payments: Paystack and Flutterwave. Transactional email: ZeptoMail.
        </p>
      </section>

      {s.video && (
        <figure className="case-study-section">
          {videoRequested ? (
            <video controls playsInline preload="none" poster={s.video.poster} className="video">
              <source src={s.video.src} type="video/mp4" />
            </video>
          ) : (
            <div className="case-study-video-prompt">
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setVideoRequested(true)}
              >
                {caseStudyUi.loadVideoLabel}
              </button>
              <p className="muted">{caseStudyUi.videoSize}</p>
            </div>
          )}
          <figcaption className="muted">{s.video.caption}</figcaption>
        </figure>
      )}

      <details className="case-study-evidence">
        <summary>Explore the original interface screenshots</summary>
        <div className="screenshots">
          {s.screenshots.map((img) => (
            <figure key={img.src} className={img.height > img.width ? 'shot shot-tall' : 'shot'}>
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
              />
              {img.caption && <figcaption className="muted">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </details>

      <section className="case-study-section">
        <h3>{s.features.title}</h3>
        <ul className="list">
          {s.features.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="case-study-section">
        <h3>{s.diagram.title}</h3>
        <ProjectArchitecture architecture={caseStudyDetails.storehatch.architecture} />
      </section>

      <section className="case-study-section">
        <h3>{s.testing.title}</h3>
        <p>{s.testing.text}</p>
      </section>

      {s.snippets.length > 0 && (
        <section className="case-study-section">
          <h3>{s.snippetsTitle}</h3>
          <p className="muted prose snippets-intro">{s.snippetsIntro}</p>
          {s.snippets.map((snip) => (
            <details key={snip.title} className="case-study-code">
              <summary>{snip.title}</summary>
              <p>{snip.note}</p>
              <pre>
                <code className={`language-${snip.language}`}>{snip.code}</code>
              </pre>
            </details>
          ))}
        </section>
      )}

      <section className="case-study-section">
        <h3>Engineering choices</h3>
        <p>
          Money is represented in kobo, and payment shares must add up before a charge is made.
          Order completion uses a serializable transaction and a conditional update to handle a
          webhook and a status check arriving together.
        </p>
        <p>
          Strike decisions use conditional updates so concurrent upheld complaints do not duplicate
          a block or its notification. The expandable excerpts above show the documented
          implementation.
        </p>
      </section>
      <section className="case-study-section">
        <h3>Scope &amp; limits</h3>
        <p>
          The source is private; the excerpts are sanitized and do not represent the entire
          application. Test totals describe the existing project snapshot and have not been
          reverified against the maintained StoreHatch application here.
        </p>
        <a href={s.sellUrl} className="case-study-inline-link" target="_blank" rel="noreferrer">
          {s.sellLabel}
        </a>
      </section>
      <section className="case-study-section cta">
        <p>{s.callText}</p>
        <a href={links.whatsapp} className="button" target="_blank" rel="noreferrer">
          {s.callLabel}
        </a>
      </section>
    </article>
  )
}
