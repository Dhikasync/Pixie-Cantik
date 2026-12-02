import { useEffect, useRef, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'
import { copy } from '../../data/copy'
import { primaryLink, sectionLinks } from '../../data/navigation'
import Button from '../ui/Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    const closeOnOutsideClick = (event) => {
      const target = event.target
      if (
        !menuRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpen(false)
      }
    }

    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event) => {
      if (event.matches) {
        setOpen(false)
        document.querySelector('a[href="#top"]')?.focus()
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsideClick)
    desktop.addEventListener('change', closeOnDesktop)

    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur-sm">
      <nav
        aria-label={copy.navLabel}
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8"
      >
        <a
          href="#top"
          aria-label="Pixie Cantik"
          className="flex items-center gap-2"
        >
          <Sparkles size={20} aria-hidden="true" className="text-accent-dark" />
          <span className="font-heading text-2xl font-semibold leading-none">
            Pixie Cantik
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {sectionLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              lang="en"
              className="text-sm font-medium text-text-muted transition-colors hover:text-text"
            >
              {item.label}
            </a>
          ))}
          <Button as="a" href={primaryLink.href} lang="en">
            {primaryLink.label}
          </Button>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border-input lg:hidden"
          aria-label={open ? copy.menuClose : copy.menuOpen}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="border-t border-border bg-bg px-5 py-4 shadow-sm lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {sectionLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                lang="en"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium hover:bg-surface-soft"
              >
                {item.label}
              </a>
            ))}
            <Button
              as="a"
              href={primaryLink.href}
              lang="en"
              onClick={() => setOpen(false)}
              className="mt-2 w-full"
            >
              {primaryLink.label}
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
