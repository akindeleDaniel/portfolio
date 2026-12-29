// Fixed-body locking also prevents background scrolling on touch browsers.
export function lockNavigationScroll(window: Window, document: Document) {
  const { style } = document.body
  const saved = {
    position: style.position,
    top: style.top,
    width: style.width,
    overflow: style.overflow,
    paddingRight: style.paddingRight,
  }
  const x = window.scrollX
  const y = window.scrollY
  const gutter = window.innerWidth - document.documentElement.clientWidth
  const padding = parseFloat(window.getComputedStyle(document.body).paddingRight) || 0
  Object.assign(style, {
    position: 'fixed',
    top: `${-y}px`,
    width: '100%',
    overflow: 'hidden',
    paddingRight: `${padding + gutter}px`,
  })
  let restored = false
  return () => {
    if (restored) return
    restored = true
    Object.assign(style, saved)
    window.scrollTo({ left: x, top: y, behavior: 'instant' })
  }
}

// Move only the horizontal category track, never the page or its ancestors.
export function categoryScrollLeft(current: number, viewport: number, left: number, width: number) {
  if (left < current) return left
  if (left + width > current + viewport) return left + width - viewport
  return current
}
