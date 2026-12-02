import { Info } from 'lucide-react'

/** Visible "Contoh:" marker used on sections with unverified content. */
export default function DemoNote({ children, className = '' }) {
  return (
    <p className={`flex items-start gap-2 text-sm text-text-muted ${className}`}>
      <Info size={16} aria-hidden="true" className="mt-1 shrink-0" />
      <span>{children}</span>
    </p>
  )
}
