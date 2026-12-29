// The same gates protect inline demos and diagrams inside a native modal.
export function observeSequenceEnvironment(
  element: HTMLElement,
  onAvailable: (available: boolean) => void,
  onReduced: (reduced: boolean) => void,
) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let inView = false
  const update = () => {
    onReduced(motion.matches)
    const modal = document.querySelector('dialog[open]')
    const blocked = !!modal && (!modal.contains(element) || modal.hasAttribute('data-closing'))
    onAvailable(inView && !document.hidden && !motion.matches && !blocked)
  }
  // Without visibility observation, retain the fully manual fallback.
  const observer =
    typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            inView = entry.isIntersecting
            update()
          },
          { threshold: 0.15 },
        )
  observer?.observe(element)
  const dialogs = new MutationObserver(update)
  dialogs.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['open', 'data-closing'],
  })
  motion.addEventListener('change', update)
  document.addEventListener('visibilitychange', update)
  update()
  return () => {
    observer?.disconnect()
    dialogs.disconnect()
    motion.removeEventListener('change', update)
    document.removeEventListener('visibilitychange', update)
  }
}
