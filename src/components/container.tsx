import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

/** Page-width wrapper: 1120px of content plus responsive side padding. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-300 px-5 sm:px-10', className)} {...props} />
}
