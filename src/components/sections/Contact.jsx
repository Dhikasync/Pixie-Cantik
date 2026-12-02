import { copy } from '../../data/copy'

export default function Contact() {
  const { contact } = copy

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-surface-soft py-14 md:py-24"
    >
      <div className="mx-auto max-w-2xl px-5 text-center md:px-8">
        <p
          lang="en"
          className="text-xs font-medium uppercase tracking-[0.2em] text-accent-dark"
        >
          {contact.eyebrow}
        </p>
        <h2 id="contact-heading" lang="en" className="mt-3 font-heading text-3xl md:text-4xl">
          {contact.heading}
        </h2>
        <p className="mt-5 text-text-muted">{contact.body}</p>
        {contact.channels?.length ? (
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {contact.channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  className="inline-block rounded-full border border-border-input bg-surface px-4 py-2 text-sm text-text underline-offset-4 hover:underline focus-visible:outline-text"
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
