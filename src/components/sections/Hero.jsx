import { copy } from '../../data/copy'
import Button from '../ui/Button'

export default function Hero() {
  const { hero } = copy

  return (
    <section id="hero" aria-labelledby="hero-heading" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p
            lang="en"
            className="text-xs font-medium uppercase tracking-[0.2em] text-accent-dark"
          >
            {hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            lang="en"
            className="mt-4 font-heading text-4xl leading-[1.05] md:text-6xl"
          >
            {hero.headline}
          </h1>
          <p lang="en" className="mt-6 max-w-xl text-lg text-text-muted">
            {hero.supporting}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="a" href="#booking" lang="en">
              {hero.primaryCta}
            </Button>
            <Button as="a" href="#services" variant="secondary" lang="en">
              {hero.secondaryCta}
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-heading text-3xl">
                  <span lang="en">{`${stat.value} ${stat.label}`}</span>
                  <span aria-hidden="true">*</span>
                </dt>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-text-muted">{hero.footnote}</p>
        </div>

        <img
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          loading="eager"
          fetchPriority="high"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </div>
    </section>
  )
}
