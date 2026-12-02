export default function ServiceCard({ service }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <img
        src={service.image.src}
        alt={service.image.alt}
        width={service.image.width}
        height={service.image.height}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover"
      />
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
