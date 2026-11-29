import { Server, Target } from 'lucide-react'
import { trace } from '@/content'
import { cn } from '@/lib/cn'
import { Badge } from '@/ui/badge'
import { Card } from '@/ui/card'

/** Lines of the "streaming answer" in the trace card, revealed one after another. */
const streamedLines = [
  { width: 'w-[94%]', delay: '1.2s' },
  { width: 'w-[78%]', delay: '2s' },
  { width: 'w-[46%]', delay: '2.8s' },
]

/** UTB Assistant's production request path as a vertical, dotted trace. */
export function TraceCard({ className }: { className?: string }) {
  return (
    <figure
      aria-labelledby="trace-caption"
      className={cn('mx-auto w-full max-w-[30rem] lg:mr-0', className)}
    >
      <div className="relative">
        <Card className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 text-xs font-semibold text-subtle-foreground">
            <span>Request path</span>
            <span className="rounded-full bg-slate-900/5 px-2 py-0.5">schematic</span>
          </div>

          <p className="mt-5 font-semibold" lang="cs">
            {trace.query}
          </p>
          <p className="mt-0.5 text-sm text-subtle-foreground">“{trace.translation}”</p>

          <ol className="relative mt-5">
            <span
              className="absolute top-3 bottom-3 left-[5px] w-1 dotted-line"
              aria-hidden="true"
            />
            {trace.steps.map((step, i) => (
              <li
                key={step.stage}
                style={{ animationDelay: `${300 + i * 150}ms` }}
                className="relative grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-2.5 pl-7 motion-safe:animate-step-in"
              >
                <span
                  className="absolute top-5 left-0 size-3.5 -translate-y-1/2 rounded-full border-[3px] border-white bg-highlight shadow-[0_0_0_1px_var(--color-tint-200)]"
                  aria-hidden="true"
                />
                <span className="text-sm">
                  <span className="font-semibold">{step.stage}</span>
                  <span className="text-subtle-foreground"> · {step.detail}</span>
                </span>
                <span className="text-sm font-bold whitespace-nowrap text-highlight tabular-nums">
                  {step.value}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-xl bg-tint-50 p-4 ring-1 ring-tint-100" aria-hidden="true">
            <span className="text-xs font-semibold text-highlight">Answer, streaming</span>
            <span className="mt-2.5 grid gap-2">
              {streamedLines.map(({ width, delay }, i) => (
                <span key={delay} className={cn('relative block', width)}>
                  <span
                    style={{ animationDelay: delay }}
                    className="block h-1.5 origin-left rounded-full bg-tint-200 motion-safe:animate-stream"
                  />
                  {i === streamedLines.length - 1 && (
                    <span
                      style={{ animationDelay: '3.6s' }}
                      className="absolute -top-1 -right-2 h-3.5 w-0.5 rounded-full bg-highlight motion-safe:animate-blink"
                    />
                  )}
                </span>
              ))}
            </span>
          </div>
        </Card>

        {/* Floating facts */}
        <Badge className="absolute -top-4 -right-3 bg-tint-50 py-2 pr-3.5 font-semibold text-highlight-strong shadow-float ring-2 ring-tint-300 sm:-right-6">
          <Server className="text-highlight" aria-hidden="true" />
          {trace.hostingBadge}
        </Badge>
        <Badge className="absolute -bottom-4 -left-3 bg-white py-2 shadow-float sm:-left-6">
          <Target className="text-highlight" aria-hidden="true" />
          {trace.retrievalBadge}
        </Badge>
      </div>

      <figcaption id="trace-caption" className="mt-8 text-center text-xs text-subtle-foreground">
        {trace.footnote}
      </figcaption>
    </figure>
  )
}
