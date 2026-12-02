import { copy } from '../../data/copy'
import { assetPath } from '../../utils/assets'
import { footerLinks, primaryLink } from '../../data/navigation'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-text text-text-inverse">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto] md:px-8">
        <div>
          <p className="font-heading text-2xl font-semibold">
            <img
              src={assetPath('images/logo-pixie-cantik.png')}
              alt="Pixie Cantik"
              className="h-32 w-auto rounded-md bg-text-inverse px-3 py-2"
            />
          </p>
          <p lang="en" className="mt-2 max-w-md text-sm text-text-inverse-muted">
            {copy.footer.positioning}
          </p>
          <p className="mt-4 text-sm text-text-inverse-muted">
            WhatsApp:{' '}
            <a
              href="https://wa.me/6281234567890"
              className="underline underline-offset-4 hover:text-text-inverse"
            >
              +62 812 3456 7890
            </a>
          </p>
        </div>

        <nav aria-label={copy.footerNavLabel}>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {[...footerLinks, primaryLink].map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  lang="en"
                  className="text-sm text-text-inverse-muted underline-offset-4 hover:text-text-inverse hover:underline focus-visible:outline-text-inverse"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-text-inverse-muted/30">
        <div className="mx-auto max-w-7xl px-5 py-8 text-sm text-text-inverse-muted md:px-8">
          <p>{copy.footer.copyright(currentYear)}</p>
          <p className="mt-2 max-w-3xl">{copy.footer.notice}</p>
        </div>
      </div>
    </footer>
  )
}
