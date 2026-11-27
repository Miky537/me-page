import { cn } from '@/lib/cn'

/** Classes for one segment (a link or a button). */
export function segmentClass(selected: boolean) {
  return cn(
    'relative z-10 flex h-9 items-center justify-center rounded-full px-2 text-[0.8125rem] font-semibold whitespace-nowrap transition-colors duration-300 sm:px-4 sm:text-sm',
    selected ? 'text-foreground' : 'text-subtle-foreground hover:text-foreground',
  )
}
