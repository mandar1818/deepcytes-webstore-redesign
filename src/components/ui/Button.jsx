import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const buttonVariants = {
  primary:
    'bg-white text-[#04060a] font-semibold shadow-[0_0_24px_-8px_rgba(255,255,255,0.4)] hover:bg-[#dff7fc]',
  accent:
    'bg-dc-cyan text-[#04060a] font-semibold shadow-[0_0_22px_-6px_rgba(6,182,212,0.5)] hover:bg-dc-cyan-bright',
  secondary:
    'border border-white/15 bg-white/[0.03] text-white font-medium hover:border-dc-cyan/50 hover:bg-dc-cyan/[0.06]',
  ghost: 'text-dc-text-muted hover:bg-white/[0.05] hover:text-white',
}

const buttonSizes = {
  sm: 'h-9 px-4 text-xs sm:text-sm rounded-full',
  md: 'h-11 px-5 text-sm rounded-full',
  lg: 'h-12 px-7 text-sm sm:text-base rounded-full',
}

/**
 * Motion-enabled button primitive calibrated to the DeepCytes obsidian & cyan identity.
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
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.14 }}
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
