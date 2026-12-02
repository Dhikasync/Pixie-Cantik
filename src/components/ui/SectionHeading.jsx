import DemoNote from './DemoNote'

/** Section eyebrow + heading + optional sample-content note. */
export default function SectionHeading({ id, eyebrow, title, note, children }) {
  return (
    <div className="max-w-2xl">
      <p
        lang="en"
        className="text-xs font-medium uppercase tracking-[0.2em] text-accent-dark"
      >
        {eyebrow}
      </p>
      <h2 id={id} lang="en" className="mt-3 font-heading text-3xl md:text-4xl">
        {title}
      </h2>
      {note && <DemoNote className="mt-4">{note}</DemoNote>}
      {children}
    </div>
  )
}
