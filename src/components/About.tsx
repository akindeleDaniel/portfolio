import { about, links, site } from '../content.ts'

export default function About() {
  return (
    <section id="about" className="section container about-section" aria-labelledby="about-heading">
      <div className="about-editorial">
        <figure className="about-photograph">
          <img
            src={about.photo.src}
            alt={about.photo.alt}
            width={about.photo.width}
            height={about.photo.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{about.photoCaption}</figcaption>
        </figure>
        <div className="about-copy">
          <h2 id="about-heading">
            <span className="sr-only">About me. </span>
            {about.title}
          </h2>
          <p className="about-introduction">{about.introduction}</p>
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>{about.closing}</p>
          <a className="about-profile-link" href={links.github} target="_blank" rel="noreferrer">
            See what I am building on GitHub
          </a>
          {links.cv && (
            <a className="about-profile-link" href={links.cv}>
              Download {site.shortName}’s CV
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
