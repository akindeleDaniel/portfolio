import { useEffect, useRef, useState } from 'react'
import { hero, links, site } from '../content.ts'
import { observeHeroGlitches } from '../heroEntrance.ts'

export default function Hero() {
  const [photoOpen, setPhotoOpen] = useState(false)
  const photoDialog = useRef<HTMLDialogElement>(null)
  const heroElement = useRef<HTMLElement>(null)

  useEffect(() => {
    if (heroElement.current) return observeHeroGlitches(heroElement.current)
  }, [])

  useEffect(() => {
    if (!photoOpen) return
    const dialog = photoDialog.current
    if (!dialog) return
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [photoOpen])

  return (
    <section ref={heroElement} className="container hero-home" aria-labelledby="hero-title">
      <div className="hero-text">
        <p className="hero-identity">
          {site.name}
          <span aria-hidden="true"> / </span>
          <span>
            {site.role}
            <span className="hero-mobile-availability">{hero.availability}</span>
          </span>
        </p>
        <h1 id="hero-title">
          {hero.title}
          <span className="hero-glitch hero-glitch--upper" aria-hidden="true">
            {hero.title}
          </span>
          <span className="hero-glitch hero-glitch--lower" aria-hidden="true">
            {hero.title}
          </span>
        </h1>
        <p className="hero-intro">{hero.intro}</p>
        <div className="hero-actions">
          <a href={links.whatsapp} className="button" target="_blank" rel="noreferrer">
            {hero.hireLabel}
            <span aria-hidden="true">↗</span>
          </a>
          <a href="/#projects" className="hero-work-link">
            {hero.workLabel}
          </a>
          {links.calendly && (
            <a href={links.calendly} className="hero-work-link" target="_blank" rel="noreferrer">
              {hero.callLabel}
            </a>
          )}
          {links.cv && (
            <a href={links.cv} className="hero-work-link" download>
              {hero.cvLabel}
            </a>
          )}
        </div>
        <div className="hero-details">
          <p>{hero.availability}</p>
          <div className="hero-professional-links" aria-label="Professional profiles">
            <a href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <figure className="hero-portrait">
        <div className="portrait">
          <button
            className="portrait-button"
            type="button"
            onClick={() => setPhotoOpen(true)}
            aria-label="View full portrait of Daniel Akindele Ojo"
          >
            <img
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={hero.photo.width}
              height={hero.photo.height}
              fetchPriority="high"
            />
          </button>
        </div>
        <figcaption>
          {site.location}
          <span>{site.timezone}</span>
        </figcaption>
      </figure>
      <dialog
        ref={photoDialog}
        className="photo-viewer"
        aria-label="Full portrait of Daniel Akindele Ojo"
        onClose={() => setPhotoOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            setPhotoOpen(false)
        }}
      >
        <button
          className="photo-viewer-close"
          type="button"
          onClick={() => setPhotoOpen(false)}
          aria-label="Close full portrait"
          autoFocus
        >
          <svg
            width="22"
            height="22"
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
        <img
          src={hero.photo.src}
          alt={hero.photo.alt}
          width={hero.photo.width}
          height={hero.photo.height}
        />
      </dialog>
    </section>
  )
}
