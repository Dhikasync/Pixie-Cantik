import { copy } from '../../data/copy'
import { services } from '../../data/services'
import SectionHeading from '../ui/SectionHeading'
import ServiceCard from '../ui/ServiceCard'

export default function Services() {
  const { services: content } = copy

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-surface-soft py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="services-heading"
          eyebrow={content.eyebrow}
          title={content.heading}
          note={content.note}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
