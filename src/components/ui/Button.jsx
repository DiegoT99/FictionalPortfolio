import { motion as Motion } from 'framer-motion'

const motionProps = {
  whileHover: { y: -2, scale: 1.01 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.18, ease: 'easeOut' },
}

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseClassName =
    variant === 'primary'
      ? 'inline-flex items-center justify-center rounded-full bg-text px-6 py-3 text-sm font-semibold text-white shadow-halo transition hover:bg-brand'
      : 'inline-flex items-center justify-center rounded-full border border-line bg-panel/80 px-6 py-3 text-sm font-semibold text-text transition hover:border-brand/30 hover:bg-brand-soft/60'

  if (href) {
    return (
      <Motion.a
        href={href}
        className={`${baseClassName} ${className}`.trim()}
        {...motionProps}
        {...props}
      >
        {children}
      </Motion.a>
    )
  }

  return (
    <Motion.button
      className={`${baseClassName} ${className}`.trim()}
      type="button"
      {...motionProps}
      {...props}
    >
      {children}
    </Motion.button>
  )
}