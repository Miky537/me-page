import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { flows } from '@/content'
import { cn } from '@/lib/cn'
import { segmentClass } from '@/ui/segment-class'
import { Segmented } from '@/ui/segmented'

type FlowKey = keyof typeof flows
const flowKeys = Object.keys(flows) as FlowKey[]

/**
 * The architecture as a vertical path: switch between the two pipelines, read the steps top
 * to bottom. The switch follows the WAI-ARIA tabs pattern (arrow keys, Home, End).
 */
export function Pipeline() {
  const [active, setActive] = useState<FlowKey>('question')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const baseId = useId()
  const activeIndex = flowKeys.indexOf(active)
  const steps = flows[active].steps

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = flowKeys.length - 1
    const moves: Record<string, number> = {
      ArrowRight: Math.min(last, activeIndex + 1),
      ArrowLeft: Math.max(0, activeIndex - 1),
      Home: 0,
      End: last,
    }
    const targetIndex = moves[event.key]
    if (targetIndex === undefined) return
    const targetKey = flowKeys[targetIndex]
    if (!targetKey) return
    event.preventDefault()
    setActive(targetKey)
    tabRefs.current[targetIndex]?.focus()
  }

  return (
    <div>
      <Segmented
        count={flowKeys.length}
        index={activeIndex}
        role="tablist"
        aria-label="Pipeline"
        className="w-full max-w-md"
      >
        {flowKeys.map((key, i) => (
          <button
            key={key}
            ref={(node) => {
              tabRefs.current[i] = node
            }}
            type="button"
            role="tab"
            id={`${baseId}-${key}`}
            aria-selected={active === key}
            aria-controls={`${baseId}-panel`}
            tabIndex={active === key ? 0 : -1}
            onClick={() => setActive(key)}
            onKeyDown={onKeyDown}
            className={segmentClass(active === key)}
          >
            {flows[key].label}
          </button>
        ))}
      </Segmented>

      <ol
        key={active}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-${active}`}
        className="relative mt-8"
      >
        {steps.map((step, i) => {
          const last = i === steps.length - 1
          return (
            <li
              key={step.title}
              style={{ animationDelay: `${i * 70}ms` }}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 motion-safe:animate-step-in"
            >
              {!last && (
                <span
                  className="absolute top-12 bottom-1 left-[18px] w-1 dotted-line"
                  aria-hidden="true"
                />
              )}
              <span
                className={cn(
                  'relative grid size-10 place-items-center rounded-full bg-white text-sm font-bold text-highlight shadow-sm ring-1 ring-tint-100',
                  last && 'bg-highlight text-white ring-highlight',
                )}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className={cn('pt-2', !last && 'pb-9')}>
                <h4 className="text-lg font-bold tracking-tight">{step.title}</h4>
                <p className="mt-1 max-w-[42rem] leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
                <p className="mt-2 max-w-[42rem] text-sm leading-relaxed text-subtle-foreground">
                  {step.detail}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
