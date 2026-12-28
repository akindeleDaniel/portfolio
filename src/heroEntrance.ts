// Per-document entrance memory, without storage or visitor tracking.
const enteredDocuments = new WeakSet<Document>()

export function observeHeroGlitches(element: HTMLElement) {
  const document = element.ownerDocument
  const view = document.defaultView
  const headline = element.querySelector('h1')
  if (!view?.matchMedia || !view.IntersectionObserver || !headline) return () => {}

  const motion = view.matchMedia('(prefers-reduced-motion: reduce)')
  let inView = false
  let disposed = false
  let active = false
  let timer: number | undefined
  const available = () => inView && !document.hidden && !motion.matches && !disposed
  const clearTimer = () => {
    if (timer !== undefined) view.clearTimeout(timer)
    timer = undefined
  }
  const settle = () => {
    clearTimer()
    active = false
    delete element.dataset.heroGlitch
    delete element.dataset.heroSlice
  }
  const schedule = () => {
    if (!available() || active || timer !== undefined) return
    timer = view.setTimeout(() => {
      timer = undefined
      start('ambient')
    }, 5000)
  }
  const start = (kind: 'entrance' | 'ambient') => {
    if (!available() || active) return
    clearTimer()
    active = true
    const duration = kind === 'entrance' ? 720 : Math.round(150 + Math.random() * 150)
    if (kind !== 'entrance') {
      // Select a band inside an actual text line, rather than a percentage that
      // can land in the whitespace between wrapped lines. One layout read per burst.
      const height = headline.clientHeight
      const lineHeight = Number.parseFloat(view.getComputedStyle(headline).lineHeight)
      if (!height || !Number.isFinite(lineHeight) || lineHeight <= 0) {
        active = false
        schedule()
        return
      }
      const lines = Math.max(1, Math.round(height / lineHeight))
      const line = Math.min(lines - 1, Math.floor(Math.random() * lines))
      const top = (line + 0.2) * lineHeight
      element.style.setProperty('--hero-ambient-duration', `${duration}ms`)
      element.style.setProperty('--hero-slice-top', `${top}px`)
      element.style.setProperty(
        '--hero-slice-bottom',
        `${Math.max(0, height - top - lineHeight * 0.46)}px`,
      )
      element.dataset.heroSlice = Math.random() < 0.5 ? 'upper' : 'lower'
    }
    element.dataset.heroGlitch = kind
    timer = view.setTimeout(() => {
      timer = undefined
      settle()
      schedule()
    }, duration)
  }
  const update = () => {
    if (motion.matches) enteredDocuments.add(document)
    if (!available()) {
      settle()
    } else if (!enteredDocuments.has(document)) {
      enteredDocuments.add(document)
      // Reserve the sequence while the visitor first reads the clean headline.
      // Repeated visibility callbacks must not interrupt this pause.
      active = true
      timer = view.setTimeout(() => {
        timer = undefined
        active = false
        start('entrance')
      }, 750)
    } else {
      schedule()
    }
  }
  const observer = new view.IntersectionObserver(
    ([entry]) => {
      inView = !!entry?.isIntersecting && entry.intersectionRatio >= 0.15
      update()
    },
    { threshold: 0.15 },
  )
  observer.observe(headline)
  document.addEventListener('visibilitychange', update)
  motion.addEventListener('change', update)
  update()

  return () => {
    disposed = true
    settle()
    observer.disconnect()
    document.removeEventListener('visibilitychange', update)
    motion.removeEventListener('change', update)
    for (const property of ['--hero-ambient-duration', '--hero-slice-top', '--hero-slice-bottom']) {
      element.style.removeProperty(property)
    }
  }
}
