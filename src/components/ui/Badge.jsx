import { cn } from '../../utils/cn'

const badgeVariants = {
  cyan: 'border-dc-cyan/30 bg-dc-cyan/10 text-dc-cyan-bright',
  blue: 'border-dc-blue/30 bg-dc-blue/10 text-blue-300',
  neutral: 'border-dc-border-bright bg-dc-surface-elevated text-dc-text-muted',
}

/**
 * Compact pill badge for status indicators, tags, and category labels.
 */
export function Badge({
  variant = 'cyan',
  icon: Icon,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide',
        badgeVariants[variant] || badgeVariants.cyan,
        className,
      )}
      {...props}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  )
}
