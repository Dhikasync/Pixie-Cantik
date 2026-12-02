import { copy } from '../../data/copy'

export default function TrustStrip() {
  const items = [
    ...copy.trustStrip.map((item, index) => ({ key: `a-${item}-${index}`, item })),
    ...copy.trustStrip.map((item, index) => ({ key: `b-${item}-${index}`, item })),
  ]

  return (
    <section
      id="values"
      aria-label={copy.trustStripLabel}
      className="border-y border-border bg-surface-soft"
    >
      <div className="overflow-hidden">
        <ul className="flex w-max animate-marquee items-center py-5">
          {items.map(({ key, item }) => (
            <li
              key={key}
              lang="en"
              aria-hidden={key.startsWith('b-')}
              className="pr-8 text-sm font-medium text-text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
