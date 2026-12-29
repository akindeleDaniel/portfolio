export type SequenceSnapshot = {
  index: number
  playing: boolean
  running: boolean
  elapsedMs: number
  revision: number
  holding: boolean
}

type Clock = {
  now: () => number
  schedule: (callback: () => void, delay: number) => ReturnType<typeof setTimeout>
  cancel: (timer: ReturnType<typeof setTimeout>) => void
}

// One timer per visible sequence. Suspension retains the remaining stage time.
export function createSequencePlayer(
  count: number,
  duration: number,
  publish: (snapshot: SequenceSnapshot) => void,
  clock: Clock = {
    now: () => performance.now(),
    // Native browser timers must be called through their global receiver.
    schedule: (callback, delay) => globalThis.setTimeout(callback, delay),
    cancel: (timer) => globalThis.clearTimeout(timer),
  },
  finalHold = 0,
  progressRefreshMs = 0,
) {
  if (
    !Number.isInteger(count) ||
    count < 1 ||
    !Number.isFinite(duration) ||
    duration <= 0 ||
    !Number.isFinite(finalHold) ||
    finalHold < 0 ||
    !Number.isFinite(progressRefreshMs) ||
    progressRefreshMs < 0
  ) {
    throw new Error('A sequence requires a positive stage count and duration')
  }
  let index = 0,
    playing = true,
    available = false,
    elapsed = 0,
    started = 0,
    revision = 0
  let disposed = false
  let holding = false
  const phaseDuration = () => (holding ? finalHold : duration)
  let timer: ReturnType<typeof setTimeout> | undefined
  const stopTimer = () => {
    if (timer === undefined) return
    clock.cancel(timer)
    timer = undefined
    elapsed = Math.min(phaseDuration(), elapsed + Math.max(0, clock.now() - started))
  }
  const emit = () =>
    publish({
      index,
      playing,
      running: playing && available,
      elapsedMs: elapsed,
      revision: ++revision,
      holding,
    })
  const schedule = () => {
    if (!playing || !available || disposed) return
    started = clock.now()
    timer = clock.schedule(
      () => {
        timer = undefined
        if (disposed) return
        elapsed = Math.min(phaseDuration(), elapsed + Math.max(0, clock.now() - started))
        if (elapsed >= phaseDuration()) {
          if (index === count - 1 && finalHold > 0 && !holding) {
            holding = true
          } else {
            index = (index + 1) % count
            holding = false
          }
          elapsed = 0
        }
        emit()
        schedule()
      },
      Math.min(progressRefreshMs || Infinity, Math.max(0, phaseDuration() - elapsed)),
    )
  }
  const change = (action: () => void) => {
    if (disposed) return
    stopTimer()
    action()
    emit()
    schedule()
  }
  return {
    setAvailable(value: boolean) {
      if (available !== value)
        change(() => {
          available = value
        })
    },
    pause() {
      if (playing)
        change(() => {
          playing = false
        })
    },
    play() {
      if (!playing)
        change(() => {
          playing = true
        })
    },
    select(next: number) {
      if (!Number.isInteger(next) || next < 0 || next >= count) return
      change(() => {
        index = next
        elapsed = 0
        holding = false
        playing = false
      })
    },
    restart() {
      change(() => {
        index = 0
        elapsed = 0
        holding = false
        playing = true
      })
    },
    dispose() {
      stopTimer()
      disposed = true
    },
  }
}

// Tracks, heading and preview all derive from the same playback snapshot.
export function sequenceSegments(snapshot: SequenceSnapshot, count: number, duration: number) {
  return Array.from({ length: count }, (_, index) => {
    const state =
      snapshot.holding || index < snapshot.index
        ? 'complete'
        : index === snapshot.index
          ? 'active'
          : 'upcoming'
    const fraction =
      state === 'complete'
        ? 1
        : state === 'upcoming'
          ? 0
          : Math.min(1, Math.max(0, snapshot.elapsedMs / duration))
    return { state, fraction }
  })
}

// A continuous track uses the same completed stages and active fraction.
export function sequenceProgress(snapshot: SequenceSnapshot, count: number, duration: number) {
  const segments = sequenceSegments(snapshot, count, duration)
  return segments.reduce((total, segment) => total + segment.fraction, 0) / count
}
