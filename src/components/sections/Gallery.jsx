import { copy } from '../../data/copy'
import { gallery } from '../../data/gallery'
import SectionHeading from '../ui/SectionHeading'

export default function Gallery() {
  const { gallery: content } = copy

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-surface-soft py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="gallery-heading"
          eyebrow={content.eyebrow}
          title={content.heading}
          note={content.note}
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
              className={`w-full rounded-lg object-cover ${
                item.id === 'gallery-1' || item.id === 'gallery-4'
                  ? 'aspect-[3/4]'
                  : 'aspect-[4/3]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
