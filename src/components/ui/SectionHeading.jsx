import { cn } from '../../utils/cn'

/**
 * Consistent section eyebrow, title, and supporting description block.
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  className,
}) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-dc-cyan-bright uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
        {title}
        {highlight && (
          <>
            {' '}
            <span className="bg-gradient-to-r from-dc-cyan-bright via-dc-cyan to-dc-blue bg-clip-text text-transparent">
              {highlight}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-dc-text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}
