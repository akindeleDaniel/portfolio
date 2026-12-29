import { useEffect, useRef, useState, type RefObject } from 'react'
import { createSequencePlayer, type SequenceSnapshot } from './sequencePlayer.ts'
import { observeSequenceEnvironment } from './sequenceEnvironment.ts'

export function useAutoSequence<T extends HTMLElement>(
  ref: RefObject<T | null>,
  count: number,
  duration = 5500,
  finalHold = 0,
  progressRefreshMs = 0,
) {
  const player = useRef<ReturnType<typeof createSequencePlayer> | null>(null)
  const [snapshot, setSnapshot] = useState<SequenceSnapshot>({
    index: 0,
    playing: true,
    running: false,
    elapsedMs: 0,
    revision: 0,
    holding: false,
  })
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const sequence = createSequencePlayer(
      count,
      duration,
      setSnapshot,
      undefined,
      finalHold,
      progressRefreshMs,
    )
    player.current = sequence
    const stopObserving = observeSequenceEnvironment(element, sequence.setAvailable, setReduced)
    return () => {
      sequence.dispose()
      player.current = null
      stopObserving()
    }
  }, [ref, count, duration, finalHold, progressRefreshMs])
  return {
    ...snapshot,
    reduced,
    duration,
    pause: () => player.current?.pause(),
    select: (index: number) => player.current?.select(index),
    toggle: () => (snapshot.playing ? player.current?.pause() : player.current?.play()),
    restart: () => player.current?.restart(),
  }
}
