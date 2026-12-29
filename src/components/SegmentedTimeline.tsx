import { useRef, type ReactNode } from 'react'
import { useAutoSequence } from '../useAutoSequence.ts'
import { sequenceProgress, sequenceSegments } from '../sequencePlayer.ts'
import { workshopDestination } from '../workshopNavigation.ts'
import PlaybackControls from './PlaybackControls.tsx'

type Step = { id: string; name: string; text: string; output: string }
type Props = {
  steps: readonly Step[]
  previewId: string
  previewLabel: string
  label: string
  duration?: number
  finalHold?: number
  children: (state: { index: number; playing: boolean }) => ReactNode
}

// One owner for the tracks, manual selection, playback and preview state.
export default function SegmentedTimeline({
  steps,
  previewId,
  previewLabel,
  label,
  duration = 5500,
  finalHold = 3000,
  children,
}: Props) {
  const element = useRef<HTMLDivElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const mobileButtons = useRef<(HTMLButtonElement | null)[]>([])
  const sequence = useAutoSequence(element, steps.length, duration, finalHold, 100)
  const segments = sequenceSegments(sequence, steps.length, duration)
  const progress = sequenceProgress(sequence, steps.length, duration)

  return (
    <div ref={element} className="workshop">
      <ol className="workshop-stages" aria-label="Timeline stages">
        {steps.map((step, index) => (
          <li key={step.id} data-selected={sequence.index === index || undefined}>
            <h3>
              <button
                type="button"
                ref={(button) => {
                  buttons.current[index] = button
                }}
                aria-pressed={sequence.index === index}
                aria-controls={previewId}
                onClick={() => sequence.select(index)}
                onKeyDown={(event) => {
                  const next = workshopDestination(event.key, index, steps.length)
                  if (next === null) return
                  event.preventDefault()
                  sequence.select(next)
                  buttons.current[next]?.focus()
                }}
              >
                {step.name}
              </button>
            </h3>
            <p>{step.text}</p>
            <p className="workshop-output">{step.output}</p>
            <span className="stage-progress" aria-hidden="true">
              <i
                data-state={segments[index].state}
                style={{ transform: `scaleX(${segments[index].fraction})` }}
              />
            </span>
          </li>
        ))}
      </ol>
      <div className="sequence-toolbar">
        <span>{label}</span>
        <PlaybackControls
          label={label}
          playing={sequence.playing}
          reduced={sequence.reduced}
          onToggle={sequence.toggle}
          onRestart={sequence.restart}
        />
      </div>
      <figure
        id={previewId}
        className="workshop-product"
        data-stage={sequence.index}
        aria-label={previewLabel}
      >
        <div className="workshop-mobile-stages" role="group" aria-label="Preview stage">
          {steps.map((step, index) => (
            <button
              key={step.id}
              type="button"
              ref={(button) => {
                mobileButtons.current[index] = button
              }}
              aria-pressed={sequence.index === index}
              aria-controls={previewId}
              onClick={() => sequence.select(index)}
              onKeyDown={(event) => {
                const next = workshopDestination(event.key, index, steps.length)
                if (next === null) return
                event.preventDefault()
                sequence.select(next)
                mobileButtons.current[next]?.focus()
              }}
            >
              {step.name}
            </button>
          ))}
          <span
            className="workshop-mobile-progress"
            role="progressbar"
            aria-label={`${label} progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            data-advancing={
              (sequence.running && sequence.elapsedMs > 0 && !sequence.holding) || undefined
            }
          >
            <i style={{ transform: `scaleX(${progress})` }} />
          </span>
        </div>
        {children({ index: sequence.index, playing: sequence.playing })}
      </figure>
      <div
        className="workshop-mobile-details"
        aria-live={sequence.playing ? 'off' : 'polite'}
        aria-atomic="true"
      >
        {steps.map((step, index) => (
          <article
            key={step.id}
            aria-hidden={sequence.index !== index}
            inert={sequence.index !== index}
          >
            <h3>{step.name}</h3>
            <p>{step.text}</p>
            <p className="workshop-output">{step.output}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
