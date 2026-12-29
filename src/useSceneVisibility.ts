import { useEffect, useRef, useState } from 'react'

// Finite scenes start in view. One-shot entrances retain their completed state.
// All copy and the completed illustrations remain usable without this hook.
export function useSceneVisibility<T extends HTMLElement>(once = false) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    let inView = false
    const update = () =>
      setVisible((previous) => (once && previous) || (inView && !document.hidden))
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        update()
      },
      { threshold: 0.15 },
    )
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [once])
  return { ref, visible }
}
