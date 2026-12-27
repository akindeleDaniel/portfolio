import { contact, links, site } from '../content.ts'
import { useSceneVisibility } from '../useSceneVisibility.ts'
import ContactIcon from './ContactIcon.tsx'

export default function Contact() {
  const { ref, visible } = useSceneVisibility<HTMLElement>(true)
  return (
    <section
      ref={ref}
      id="contact"
      className="contact-finale"
      data-in-view={visible || undefined}
      aria-labelledby="contact-heading"
    >
      <div className="contact-aperture" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="container contact-finale-inner">
        <p className="contact-availability">{site.availability}</p>
        <h2 id="contact-heading">
          {contact.title.split('\n').map((line) => (
            <span key={line} className="contact-title-line">
              <span>{line}</span>
            </span>
          ))}
        </h2>
        <div className="contact-conversation">
          <p>{contact.intro}</p>
          <div className="actions">
            <a className="button" href={links.whatsapp} target="_blank" rel="noreferrer">
              <ContactIcon name="WhatsApp" />
              {contact.whatsappLabel}
            </a>
            <a className="button button-ghost" href={`mailto:${links.email}`}>
              <ContactIcon name="Email" />
              {contact.emailLabel}
            </a>
            {links.calendly && (
              <a
                className="button button-ghost"
                href={links.calendly}
                target="_blank"
                rel="noreferrer"
              >
                {contact.callLabel}
              </a>
            )}
          </div>
        </div>
        <ul className="finale-contact-list">
          {contact.items.map((item) => {
            const external = !item.href.startsWith('mailto:')
            return (
              <li key={item.label}>
                <span className="contact-method-label">
                  <ContactIcon name={item.label} />
                  {item.label}
                </span>
                <a
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  {item.value}
                </a>
              </li>
            )
          })}
        </ul>
        <div className="contact-signoff">
          <p>{contact.timezoneText}</p>
          <p>{contact.closing}</p>
        </div>
      </div>
    </section>
  )
}
