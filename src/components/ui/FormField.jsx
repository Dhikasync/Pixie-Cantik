import { AlertCircle } from 'lucide-react'

/** Label + control slot + helper + inline error, with linked message IDs. */
export default function FormField({ id, label, helper, error, children }) {
  const helperId = `${id}-helper`
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-text">
        {label}
      </label>
      {children}
      {helper && (
        <p id={helperId} className="text-sm text-text-muted">
          {helper}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          className="flex items-center gap-2 text-sm text-error"
          aria-live="polite"
        >
          <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
