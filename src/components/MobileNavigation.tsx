import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { header, links, nav } from '../content.ts'
import { lockNavigationScroll } from '../mobileNavigation.ts'

const items = [{ label: 'Home', href: '/#main-content' }, ...nav]

export default function MobileNavigation() {
  const location = useLocation()
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const motion = useRef<Animation | null>(null)
  const unlock = useRef<(() => void) | null>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('main-content')

  function finishClose() {
    dialog.current?.close()
    unlock.current?.()
    unlock.current = null
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  function close(animate = true, afterClose?: () => void) {
    if (!dialog.current?.open) return
    motion.current?.cancel()
    const finish = () => {
      finishClose()
      afterClose?.()
    }
    if (
      animate &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      panel.current?.animate
    ) {
      motion.current = panel.current.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }],
        { duration: 220, easing: 'ease-in', fill: 'forwards' },
      )
      void motion.current.finished.then(finish, () => {})
    } else finish()
  }

  function show() {
    if (!dialog.current || dialog.current.open) return
    motion.current?.cancel()
    unlock.current = lockNavigationScroll(window, document)
    dialog.current.showModal()
    setOpen(true)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && panel.current?.animate)
      motion.current = panel.current.animate(
        [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }],
        { duration: 280, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
      )
  }

  useEffect(() => {
    // Route changes and crossing into horizontal navigation release the modal.
    const element = dialog.current
    const restore = () => {
      motion.current?.cancel()
      element?.close()
      unlock.current?.()
      unlock.current = null
      setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 56rem)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onResize = () => {
      if (desktop.matches) restore()
    }
    const onMotion = () => {
      if (reduced.matches) motion.current?.finish()
    }
    desktop.addEventListener('change', onResize)
    reduced.addEventListener('change', onMotion)
    return () => {
      desktop.removeEventListener('change', onResize)
      reduced.removeEventListener('change', onMotion)
      restore()
    }
  }, [location.key])

  useEffect(() => {
    if (location.pathname !== '/') return
    const update = () => {
      if (!window.matchMedia('(max-width: 55.99rem)').matches || dialog.current?.open) return
      const threshold = window.innerHeight * 0.3
      let current = 'main-content'
      for (const item of nav) {
        const id = item.href.split('#')[1]
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= threshold) current = id
      }
      setActive(current)
    }
    let frame = 0
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          update()
        })
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [location.pathname])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="menu-button mobile-menu-button"
        aria-label={header.openMenuLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={show}
      >
        <span className="menu-icon" aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        className="mobile-drawer"
        aria-labelledby="mobile-navigation-title"
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div ref={panel} className="mobile-drawer-panel">
          <div className="mobile-drawer-heading">
            <span id="mobile-navigation-title">Navigation</span>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => close()}
              aria-label={header.closeMenuLabel}
              autoFocus
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile main">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={
                  location.pathname === '/' && active === item.href.split('#')[1]
                    ? 'location'
                    : undefined
                }
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                  event.preventDefault()
                  const href = event.currentTarget.href
                  // Unlock before native anchor navigation so the destination scroll is retained.
                  close(true, () => window.location.assign(href))
                  setActive(item.href.split('#')[1])
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-drawer-contact">
            <a
              className="button"
              href={links.whatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() => close(false)}
            >
              {header.hireLabel}
            </a>
            <div className="mobile-drawer-socials">
              <a href={links.github} target="_blank" rel="noreferrer" onClick={() => close(false)}>
                GitHub
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => close(false)}
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
