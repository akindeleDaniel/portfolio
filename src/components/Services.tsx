import { services } from '../content.ts'
import { useSceneVisibility } from '../useSceneVisibility.ts'
import ServiceIllustration from './ServiceIllustration.tsx'

function ServiceRow({ item }: { item: (typeof services.items)[number] }) {
  const { ref, visible } = useSceneVisibility<HTMLElement>()
  return (
    <article ref={ref} className="service-row" data-in-view={visible || undefined}>
      <div className="service-copy">
        <h3>{item.name}</h3>
        <p>{item.text}</p>
        <p className="service-outcome">{item.outcome}</p>
      </div>
      <figure className="service-scene">
        <ServiceIllustration kind={item.id} />
        <figcaption className="sr-only">{item.illustration}</figcaption>
      </figure>
    </article>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      className="section container services-section"
      aria-labelledby="services-heading"
    >
      <header className="editorial-heading">
        <h2 id="services-heading">
          <span className="sr-only">Services. </span>
          {services.title}
        </h2>
        <p>{services.intro}</p>
      </header>
      <div className="service-rows">
        {services.items.map((item) => (
          <ServiceRow key={item.id} item={item} />
        ))}
      </div>
      <p className="service-agreement">{services.note}</p>
    </section>
  )
}
