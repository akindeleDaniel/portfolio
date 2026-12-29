import { useEffect, useState, type RefObject } from 'react'
import {
  activeProjectTheme,
  dominantProject,
  visibleProjectArea,
  type ProjectSlug,
} from './projectExperience.ts'

// Card measurements and one hit test, batched once per frame when needed.
// Hit-testing again on scroll handles a stationary cursor as the page moves.
export function watchProjectActivation(
  section: HTMLElement,
  onChange: (slug: ProjectSlug | null) => void,
) {
  const cards = Array.from(section.querySelectorAll<HTMLElement>('.project'))
  const mobile = window.matchMedia('(max-width: 55.99rem), (hover: none), (pointer: coarse)')
  let touchActive = false
  let pointer: { x: number; y: number } | null = null
  let active: ProjectSlug | null = null
  let dominant: ProjectSlug | null = null
  let frame: number | null = null

  const commit = (next: ProjectSlug | null) => {
    if (next === active) return
    active = next
    onChange(next)
  }
  const projectOf = (element: Element | null) => {
    const card = element && cards.find((candidate) => candidate.contains(element))
    return card ? (card.dataset.project as ProjectSlug) : null
  }
  const evaluate = () => {
    frame = null
    if (document.hidden || document.querySelector('dialog[open]')) {
      commit(null)
      return
    }
    const { innerWidth: width, innerHeight: height } = window
    const header = document.querySelector<HTMLElement>('.header')
    const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0)
    if (!visibleProjectArea(section.getBoundingClientRect(), width, height, top)) {
      dominant = null
      commit(null)
      return
    }
    const scores: Partial<Record<ProjectSlug, number>> = {}
    for (const card of cards) {
      scores[card.dataset.project as ProjectSlug] = visibleProjectArea(
        card.getBoundingClientRect(),
        width,
        height,
        top,
      )
    }
    dominant = dominantProject(scores, dominant)
    const focusedElement = document.activeElement
    // A mouse-clicked link must not pin its old theme during subsequent scroll.
    const focused =
      !touchActive && focusedElement?.matches(':focus-visible') ? projectOf(focusedElement) : null
    const hovered = pointer ? projectOf(document.elementFromPoint(pointer.x, pointer.y)) : null
    commit(activeProjectTheme(scores, focused, hovered, mobile.matches || touchActive, dominant))
  }
  const schedule = () => {
    if (frame === null) frame = window.requestAnimationFrame(evaluate)
  }
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
    touchActive = false
    if (pointer?.x === event.clientX && pointer.y === event.clientY) return
    pointer = { x: event.clientX, y: event.clientY }
    schedule()
  }
  const leave = (event: PointerEvent) => {
    if (event.relatedTarget !== null) return
    pointer = null
    schedule()
  }
  const startTouch = () => {
    // Actual input wins over capability reporting, including phone emulation.
    touchActive = true
    pointer = null
    schedule()
  }
  const touch = (event: PointerEvent) => {
    if (event.pointerType === 'touch') startTouch()
  }
  const keyboard = (event: KeyboardEvent) => {
    if (event.key === 'Tab' || event.key.startsWith('Arrow')) {
      touchActive = false
      schedule()
    }
  }
  const blur = () => {
    pointer = null
    schedule()
  }

  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerover', move, { passive: true })
  window.addEventListener('pointerout', leave, { passive: true })
  window.addEventListener('pointerdown', touch, { passive: true })
  window.addEventListener('touchstart', startTouch, { passive: true })
  window.addEventListener('keydown', keyboard)
  window.addEventListener('scroll', schedule, { passive: true, capture: true })
  window.addEventListener('resize', schedule, { passive: true })
  window.addEventListener('blur', blur)
  document.addEventListener('focusin', schedule)
  document.addEventListener('focusout', schedule)
  document.addEventListener('visibilitychange', schedule)
  mobile.addEventListener('change', schedule)
  const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
  resize?.observe(section)
  cards.forEach((card) => resize?.observe(card))
  schedule()

  return () => {
    if (frame !== null) window.cancelAnimationFrame(frame)
    resize?.disconnect()
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerover', move)
    window.removeEventListener('pointerout', leave)
    window.removeEventListener('pointerdown', touch)
    window.removeEventListener('touchstart', startTouch)
    window.removeEventListener('keydown', keyboard)
    window.removeEventListener('scroll', schedule, true)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('blur', blur)
    document.removeEventListener('focusin', schedule)
    document.removeEventListener('focusout', schedule)
    document.removeEventListener('visibilitychange', schedule)
    mobile.removeEventListener('change', schedule)
  }
}

export function useProjectActivation(section: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState<ProjectSlug | null>(null)
  useEffect(() => {
    if (section.current) return watchProjectActivation(section.current, setActive)
  }, [section])
  return active
}
