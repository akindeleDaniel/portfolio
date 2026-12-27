import '../interactionMotion.css'

type Props = {
  label: string
  playing: boolean
  reduced: boolean
  onToggle: () => void
  onRestart: () => void
}

export default function PlaybackControls({ label, playing, reduced, onToggle, onRestart }: Props) {
  return (
    <div className="playback-controls" role="group" aria-label={`${label} playback`}>
      <button
        type="button"
        onClick={onToggle}
        disabled={reduced}
        aria-pressed={playing && !reduced}
        aria-label={`${playing ? 'Pause' : 'Resume'} ${label}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          {playing && !reduced ? <path d="M8 5v14M16 5v14" /> : <path d="m8 5 11 7-11 7z" />}
        </svg>
        {reduced ? 'Motion off' : playing ? 'Pause' : 'Play'}
      </button>
      <button
        type="button"
        onClick={onRestart}
        disabled={reduced}
        aria-label={`Restart ${label}`}
        title="Restart"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 10a8 8 0 1 1 0 5M4 4v6h6" />
        </svg>
      </button>
    </div>
  )
}
