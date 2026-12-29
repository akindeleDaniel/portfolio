import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { header, links, nav, site } from '../content.ts'
import MobileNavigation from './MobileNavigation.tsx'

export default function Header() {
  const location = useLocation()
  const here = location.key + location.pathname + location.search + location.hash
  const [openOn, setOpenOn] = useState<string | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const headerElement = useRef<HTMLElement>(null)
  const open = openOn === here
  const setOpen = (value: boolean) => setOpenOn(value ? here : null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenOn(null)
        menuButton.current?.focus()
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerElement.current?.contains(event.target))
        setOpenOn(null)
    }
    const desktop = window.matchMedia('(min-width: 56rem)')
    const onResize = () => setOpenOn(null)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header
      ref={headerElement}
      className={open ? 'header header-open' : 'header'}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenOn(null)
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link
          to="/"
          className="brand"
          aria-label={`${site.name}, home`}
          onClick={() => setOpen(false)}
        >
          <img src="/brands/dao-primary.svg" width={836} height={405} alt="" />
        </Link>
        <MobileNavigation />
        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? header.closeMenuLabel : header.openMenuLabel}
          onClick={() => setOpen(!open)}
        >
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav aria-label="Main" id="main-nav">
          <ul className="nav">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={links.whatsapp}
          className="button button-small header-contact"
          target="_blank"
          rel="noreferrer"
        >
          {header.hireLabel}
        </a>
      </div>
    </header>
  )
}
