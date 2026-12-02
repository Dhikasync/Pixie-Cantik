import { Scissors, Sofa, Sparkles } from 'lucide-react'
import { copy } from '../../data/copy'
import SectionHeading from '../ui/SectionHeading'

const icons = { Scissors, Sparkles, Sofa }

export default function WhyChooseUs() {
  const { whyChoose } = copy

  return (
    <section id="why-choose" aria-labelledby="why-choose-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="why-choose-heading"
          eyebrow={whyChoose.eyebrow}
          title={whyChoose.heading}
          note={whyChoose.note}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {whyChoose.benefits.map((benefit) => {
            const Icon = icons[benefit.icon]
            return (
              <article
                key={benefit.id}
                className="rounded-xl border border-border bg-surface p-8"
              >
                <Icon size={26} aria-hidden="true" className="text-accent-dark" />
                <h3 lang="en" className="mt-5 font-heading text-2xl">
                  {benefit.title}
                </h3>
                <p lang="en" className="mt-3 text-sm text-text-muted">
                  {benefit.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
