import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** Frosted white surface: the one container style used across the site. */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'rounded-2xl bg-card text-card-foreground shadow-card ring-1 ring-white backdrop-blur-xl',
        className,
      )}
      {...props}
    />
  )
}

/** Round tinted holder for a lucide icon. */
export function IconBadge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-10 shrink-0 place-items-center rounded-full bg-tint-50 text-highlight ring-1 ring-tint-100 [&_svg]:size-5',
        className,
      )}
      {...props}
    />
  )
}
