import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Info } from 'lucide-react'
import { cn } from '@/lib/cn'

type Props = {
  /** Accessible name of the button, e.g. "Why NewsAn?". */
  label: string
  title?: string
  children: ReactNode
  className?: string
}

/**
 * A small "i" button with an info card. Opens on hover for mouse users and on click or tap
 * (which also keeps it open). Closes on Escape, on a click outside, or when the pointer leaves
 * an unpinned card.
 */
export function InfoTip({ label, title, children, className }: Props) {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const rootRef = useRef<HTMLSpanElement>(null)
  const panelId = useId()
  const open = hovered || pinned

  useEffect(() => {
    if (!open) return
    const close = () => {
      setHovered(false)
      setPinned(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <span
      ref={rootRef}
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setPinned((value) => !value)}
        className={cn(
          'grid size-7 place-items-center rounded-full text-subtle-foreground ring-1 ring-border transition-colors hover:text-highlight hover:ring-tint-300',
          open && 'text-highlight ring-tint-300',
        )}
      >
        <Info className="size-4" aria-hidden="true" />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute top-full right-0 z-20 mt-2 w-72 max-w-[calc(100vw-3rem)] rounded-xl bg-white p-4 text-left text-sm shadow-float ring-1 ring-border motion-safe:animate-step-in"
        >
          {title && <p className="font-bold">{title}</p>}
          <div className="mt-1.5 grid gap-2 leading-relaxed text-muted-foreground">{children}</div>
        </div>
      )}
    </span>
  )
}
