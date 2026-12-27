import { workProcess } from '../content.ts'
import SegmentedTimeline from './SegmentedTimeline.tsx'
import './workshopAssembly.css'

export default function DevelopmentWorkshop() {
  return (
    <section
      id="process"
      className="section container workshop-section"
      aria-labelledby="workshop-heading"
    >
      <header className="editorial-heading">
        <h2 id="workshop-heading">
          <span className="sr-only">How I work. </span>
          {workProcess.title}
        </h2>
        <p>{workProcess.intro}</p>
      </header>
      <SegmentedTimeline
        steps={workProcess.steps}
        previewId="workshop-product"
        previewLabel={workProcess.illustrationLabel}
        label="Product assembly"
      >
        {({ index: stage, playing }) => (
          <>
            <div className="assembly-board" aria-hidden="true">
              <div className="assembly-scene-label">{workProcess.demo.sceneLabels[stage]}</div>
              <div className="assembly-notes">
                <svg
                  className="assembly-note-connections"
                  viewBox="0 0 800 300"
                  preserveAspectRatio="none"
                >
                  <path d="M190 100C300 100 260 200 390 180S570 80 650 120" />
                </svg>
                {workProcess.demo.notes.map((note) => (
                  <div key={note.heading} className="assembly-note">
                    <span>{note.heading}</span>
                    <strong>{note.text}</strong>
                    <i />
                    <i />
                  </div>
                ))}
              </div>
              <div className="assembly-browser">
                <div className="assembly-chrome">
                  <span />
                  <span />
                  <span />
                  <i>{workProcess.demo.workspace}</i>
                  <b />
                </div>
                <div className="assembly-interface">
                  <div className="assembly-sidebar">
                    <div className="assembly-brand">
                      <i />
                      <i />
                      <i />
                    </div>
                    {workProcess.demo.navigation.map((name) => (
                      <span key={name}>{name}</span>
                    ))}
                  </div>
                  <div className="assembly-main">
                    <div className="assembly-app-heading">
                      <strong>{workProcess.demo.heading}</strong>
                      <p>{workProcess.demo.subheading}</p>
                    </div>
                    <div className="assembly-app-body">
                      <div className="assembly-calendar">
                        <span>{workProcess.demo.schedule}</span>
                        <div className="assembly-calendar-grid">
                          {workProcess.demo.days.map((day, index) => (
                            <i key={`day-${index}`}>{day}</i>
                          ))}
                          {Array.from({ length: 21 }, (_, index) => (
                            <b key={index} data-selected={index === 10 || undefined}>
                              {index + 1}
                            </b>
                          ))}
                        </div>
                      </div>
                      <div className="assembly-booking">
                        <div className="assembly-service-preview">
                          <i />
                          <span />
                          <span />
                        </div>
                        <div className="assembly-times">
                          {workProcess.demo.times.map((time) => (
                            <span key={time}>{time}</span>
                          ))}
                        </div>
                        <div className="assembly-booking-action">
                          {workProcess.demo.action}
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="assembly-confirmation">
                <span className="assembly-check">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>
                <strong>{workProcess.demo.confirmation}</strong>
                <p>{workProcess.demo.confirmationNote}</p>
              </div>
              <div className="assembly-completion">
                {workProcess.demo.completion.map((text) => (
                  <span key={text}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                    {text}
                  </span>
                ))}
              </div>
            </div>
            <figcaption>
              <span>{workProcess.example}</span>
              <p aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
                <strong>{workProcess.steps[stage].name}.</strong>{' '}
                {workProcess.steps[stage].assembly}
              </p>
              <small>{workProcess.exampleNote}</small>
            </figcaption>
          </>
        )}
      </SegmentedTimeline>
    </section>
  )
}
