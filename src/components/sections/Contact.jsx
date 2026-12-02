import { copy } from '../../data/copy'

export default function Contact() {
  const { contact } = copy

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-surface-soft py-20 md:py-28"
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
      </div>
    </section>
  )
}
