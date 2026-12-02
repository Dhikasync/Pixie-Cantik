const variants = {
  primary:
    'bg-text text-text-inverse hover:bg-accent-dark hover:text-white focus-visible:outline-text-inverse',
  secondary:
    'border border-border-input text-text hover:bg-surface-soft focus-visible:outline-text',
  text: 'text-accent-dark underline underline-offset-4 hover:text-text',
}

/** Shared action styles. Use `as="a"` for navigation, `button` for actions. */
export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-6 py-3 font-body text-sm font-medium transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
