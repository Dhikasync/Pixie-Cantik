import { copy } from '../../data/copy'
import Button from '../ui/Button'

export default function About() {
  const { about } = copy

  return (
    <section id="about" aria-labelledby="about-heading" className="py-14 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <img
          src={about.image.src}
          alt={about.image.alt}
          width={about.image.width}
          height={about.image.height}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
        <div>
          <p
            lang="en"
            className="text-xs font-medium uppercase tracking-[0.2em] text-accent-dark"
          >
            {about.eyebrow}
          </p>
          <h2 id="about-heading" lang="en" className="mt-3 font-heading text-3xl md:text-4xl">
            {about.heading}
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} lang="en" className="mt-5 text-text-muted">
              {paragraph}
            </p>
          ))}
          <Button as="a" href="#services" variant="text" lang="en" className="mt-6 px-0">
            {about.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
