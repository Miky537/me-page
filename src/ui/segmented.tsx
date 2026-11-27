import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type SegmentedProps = ComponentProps<'div'> & {
  /** Number of equal-width segments. */
  count: number
  /** Index of the selected segment; the white thumb slides to it. */
  index: number
}

/**
 * Segmented control shell. Segments share one grid, so the thumb moves with a plain
 * transform and stays in sync with the label colours.
 */
export function Segmented({ count, index, className, children, style, ...props }: SegmentedProps) {
  return (
    <div
      className={cn('relative grid rounded-full bg-slate-900/[0.06] p-1', className)}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`, ...style }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 rounded-full bg-white shadow-sm ring-1 ring-slate-900/5 transition-transform duration-300 ease-(--ease-out-soft) motion-reduce:transition-none"
        style={{
          width: `calc((100% - 0.5rem) / ${count})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {children}
    </div>
  )
}
