import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const buttonVariants = {
  primary:
    'bg-gradient-to-r from-dc-cyan to-dc-blue text-slate-950 font-semibold shadow-[0_0_20px_-4px_rgba(6,182,212,0.45)] hover:brightness-110',
  secondary:
    'border border-dc-border-bright bg-dc-surface-elevated text-dc-text hover:border-dc-cyan/50 hover:text-white',
  ghost: 'text-dc-text-muted hover:bg-dc-surface-elevated hover:text-white',
}

const buttonSizes = {
  sm: 'h-9 px-3.5 text-sm rounded-lg',
  md: 'h-10 px-5 text-sm rounded-lg',
  lg: 'h-12 px-6 text-base rounded-xl',
}

/**
 * Motion-enabled button primitive aligned with the DeepCytes dark cyan/blue theme.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright disabled:pointer-events-none disabled:opacity-50',
        buttonVariants[variant] || buttonVariants.primary,
        buttonSizes[size] || buttonSizes.md,
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}
