import { cn } from '../../utils/cn'

const maxWidths = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[1440px]',
}

/**
 * Responsive page width container with consistent horizontal gutters.
 */
export function Container({
  as: Component = 'div',
  size = 'default',
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        maxWidths[size] || maxWidths.default,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
