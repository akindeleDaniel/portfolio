import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { caseStudyUi, type Project } from '../content.ts'
import { readingProgress } from '../caseStudyContent.ts'
import { animateCaseStudy, type MotionFrame } from '../caseStudyMotion.ts'
import '../caseStudies.css'
import ProjectBrand from './ProjectBrand.tsx'

const StoreHatchCaseStudy = lazy(() => import('../pages/StoreHatchPage.tsx'))
const PrimeHavenCaseStudy = lazy(() => import('./PrimeHavenCaseStudy.tsx'))
const TechAgroBridgeCaseStudy = lazy(() => import('./TechAgroBridgeCaseStudy.tsx'))

type Props = {
  project: Project | null
  onRequestClose: () => void
}

type ReturnPoint = {
  element: HTMLElement | null
  scrollY: number
  overflow: string
  paddingRight: string
}

export default function CaseStudyDialog({ project, onRequestClose }: Props) {
  // Retain the outgoing content until its exit finishes, including browser Back.
  const [displayed, setDisplayed] = useState(project)
  if (project && displayed !== project) setDisplayed(project)
  const dialog = useRef<HTMLDialogElement>(null)
  const reader = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLSpanElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLProgressElement>(null)
  const returnPoint = useRef<ReturnPoint | null>(null)
  const interrupted = useRef<MotionFrame | undefined>(undefined)

  useEffect(() => {
    const element = dialog.current
    const body = content.current
    if (!displayed || !element || !body) return
    let frame: number | null = null
    const update = () => {
      frame = null
      if (progress.current)
        progress.current.value = readingProgress(
          element.scrollTop,
          element.scrollHeight,
          element.clientHeight,
        )
    }
    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }
    element.addEventListener('scroll', schedule, { passive: true })
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    resize?.observe(body)
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      element.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      resize?.disconnect()
    }
  }, [displayed])

  useLayoutEffect(() => {
    const element = dialog.current
    const body = reader.current
    if (!element || !body) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animation: ReturnType<typeof animateCaseStudy> | undefined
    let cancelled = false
    const previousFrame = interrupted.current
    interrupted.current = undefined

    if (project) {
      if (!element.open) {
        const focused = document.activeElement
        returnPoint.current = {
          element: focused instanceof HTMLElement && focused !== document.body ? focused : null,
          scrollY: window.scrollY,
          overflow: document.body.style.overflow,
          paddingRight: document.body.style.paddingRight,
        }
        const gutter = window.innerWidth - document.documentElement.clientWidth
        const padding = parseFloat(getComputedStyle(document.body).paddingRight) || 0
        document.body.style.paddingRight = `${padding + gutter}px`
        document.body.style.overflow = 'hidden'
        element.showModal()
      }
      element.scrollTop = 0
      heading.current?.focus({ preventScroll: true })
      if (!reduced.matches && typeof element.animate === 'function') {
        animation = animateCaseStudy(element, body, true, previousFrame)
        void animation.finished.then(
          () => {
            if (!cancelled) animation?.cancel()
          },
          () => {},
        )
      }
    } else if (element.open) {
      const finish = () => {
        if (cancelled) return
        animation?.cancel()
        element.close()
        const saved = returnPoint.current
        if (saved) {
          document.body.style.overflow = saved.overflow
          document.body.style.paddingRight = saved.paddingRight
          window.scrollTo({ top: saved.scrollY, behavior: 'instant' })
          if (saved.element?.isConnected) saved.element.focus({ preventScroll: true })
          else {
            // A copied URL has no trigger. Return to its project, not a hidden dialog.
            const trigger = document.getElementById(`case-study-${element.dataset.project}`)
            const destination = trigger ?? document.getElementById('main-content')
            destination?.focus()
          }
        }
        returnPoint.current = null
      }
      if (!reduced.matches && typeof element.animate === 'function') {
        animation = animateCaseStudy(element, body, false, previousFrame)
        void animation.finished.then(finish, () => {})
      } else finish()
    }

    const finishMotion = () => {
      if (reduced.matches) animation?.finish()
    }
    const finishOnResize = () => animation?.finish()
    reduced.addEventListener('change', finishMotion)
    window.addEventListener('resize', finishOnResize)
    window.visualViewport?.addEventListener('resize', finishOnResize)
    return () => {
      cancelled = true
      interrupted.current = animation?.snapshot()
      animation?.cancel()
      reduced.removeEventListener('change', finishMotion)
      window.removeEventListener('resize', finishOnResize)
      window.visualViewport?.removeEventListener('resize', finishOnResize)
    }
  }, [project])

  useEffect(
    () => () => {
      dialog.current?.close()
      const saved = returnPoint.current
      if (saved) {
        document.body.style.overflow = saved.overflow
        document.body.style.paddingRight = saved.paddingRight
      }
    },
    [],
  )

  return (
    <dialog
      ref={dialog}
      className="case-study-dialog"
      data-project={displayed?.slug}
      data-closing={!project || undefined}
      aria-labelledby="case-study-title"
      onClose={() => {
        if (!dialog.current?.open) setDisplayed(null)
      }}
      onCancel={(event) => {
        event.preventDefault()
        onRequestClose()
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        ) {
          onRequestClose()
        }
      }}
    >
      {displayed && (
        <div ref={reader} className="case-study-reader">
          <div className="case-study-toolbar">
            <span ref={heading} id="case-study-title" tabIndex={-1}>
              <span className="sr-only">{displayed.name}</span>
              <ProjectBrand slug={displayed.slug} />
            </span>
            <button
              type="button"
              className="case-study-close"
              onClick={onRequestClose}
              disabled={!project}
              aria-label={caseStudyUi.closeLabel}
              title={caseStudyUi.closeLabel}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <progress
              ref={progress}
              className="case-reading-progress"
              value={0}
              max={100}
              aria-label="Case study reading progress"
            />
          </div>
          <div ref={content} className="case-study-content">
            <Suspense
              fallback={
                <p className="case-study-body" role="status">
                  {caseStudyUi.loadingLabel}
                </p>
              }
            >
              {displayed.slug === 'storehatch' ? (
                <StoreHatchCaseStudy project={displayed} />
              ) : displayed.slug === 'techagrobridge' ? (
                <TechAgroBridgeCaseStudy project={displayed} />
              ) : (
                <PrimeHavenCaseStudy project={displayed} />
              )}
            </Suspense>
            <footer className="case-study-footer">
              <button
                type="button"
                className="button button-ghost"
                onClick={onRequestClose}
                disabled={!project}
              >
                Back to selected work
              </button>
            </footer>
          </div>
        </div>
      )}
    </dialog>
  )
}
