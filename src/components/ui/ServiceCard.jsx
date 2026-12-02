export default function ServiceCard({ service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface texture-grain transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <img
        src={service.image.src}
        alt={service.image.alt}
        width={service.image.width}
        height={service.image.height}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover"
      />
      {service.recommended ? (
        <span className="absolute left-4 top-4 rounded-full bg-accent-dark px-3 py-1 text-xs font-medium text-text-inverse">
          Recommended
        </span>
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 lang="en" className="font-heading text-xl">
          {service.name}
        </h3>
        <p lang="en" className="flex-1 text-sm text-text-muted">
          {service.description}
        </p>
        <p className="pt-2 font-body text-sm font-medium text-accent-dark">
          {service.priceLabel}
        </p>
      </div>
    </article>
  )
}
