import { copy } from '../../data/copy'
import { testimonials } from '../../data/testimonials'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials() {
  const { testimonials: content } = copy

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-14 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="testimonials-heading"
          eyebrow={content.eyebrow}
          title={content.heading}
          note={content.note}
        >
          <p lang="en" className="mt-4 text-text-muted">
            {content.introduction}
          </p>
        </SectionHeading>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex h-full flex-col rounded-xl border border-border-input bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {content.cardTag && (
                <span className="w-fit rounded border border-border-input px-2 py-1 text-xs text-text-muted">
                  {content.cardTag}
                </span>
              )}
              <blockquote lang="en" className="mt-5 flex-1 font-heading text-xl leading-relaxed">
                “{testimonial.quote}”
              </blockquote>
              <p className="mt-6 text-sm text-text-muted">{testimonial.authorLabel}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
