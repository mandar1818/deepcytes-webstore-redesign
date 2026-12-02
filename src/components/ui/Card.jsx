import { cn } from '../../utils/cn'

const cardVariants = {
  default: 'bg-dc-surface border-dc-border',
  elevated: 'bg-dc-surface-elevated border-dc-border-bright shadow-lg shadow-black/40',
  accent:
    'bg-dc-surface border-dc-cyan/30 shadow-[0_0_24px_-8px_rgba(6,182,212,0.22)]',
}

/**
 * Dark-themed surface container for content blocks and feature panels.
 */
export function Card({
  as: Component = 'div',
  variant = 'default',
  interactive = false,
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        'rounded-xl border p-6 transition-colors duration-200',
        cardVariants[variant] || cardVariants.default,
        interactive && 'hover:border-dc-cyan/50',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
