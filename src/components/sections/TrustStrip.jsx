import { copy } from '../../data/copy'

export default function TrustStrip() {
  return (
    <section
      id="values"
      aria-label={copy.trustStripLabel}
      className="border-y border-border bg-surface-soft"
    >
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-sm font-medium md:justify-between md:px-8">
        {copy.trustStrip.map((item) => (
          <li key={item} lang="en">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
