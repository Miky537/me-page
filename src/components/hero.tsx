import { Award, FileText, Mail, Target } from 'lucide-react'
import { highlights, profile, trace } from '@/content'
import { cn } from '@/lib/cn'
import { Badge } from '@/ui/badge'
import { Button } from '@/ui/button'
import { Card } from '@/ui/card'
import { Container } from './container'
import { LinkedInIcon } from './icons'

/** Lines of the "streaming answer" in the trace card, revealed one after another. */
const streamedLines = [
  { width: 'w-[94%]', delay: '1.2s' },
  { width: 'w-[78%]', delay: '2s' },
  { width: 'w-[46%]', delay: '2.8s' },
]

export function Hero() {
  return (
    <section aria-labelledby="page-title" className="pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-20">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div>
          <h1
            id="page-title"
            tabIndex={-1}
            className="text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.05] font-extrabold tracking-tight focus:outline-none"
          >
            Hi, I’m {profile.name}
          </h1>
          <p className="mt-4 text-[clamp(1.25rem,2.2vw,1.625rem)] font-bold text-highlight">
            {profile.role}
          </p>
          <p className="mt-1 font-medium text-subtle-foreground">{profile.stack}</p>

          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a
                href={profile.cv.en.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`CV in English (PDF, ${profile.cv.en.size}, opens in a new tab)`}
              >
                <FileText />
                View CV
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={profile.cv.cz.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`CV in Czech (PDF, ${profile.cv.cz.size}, opens in a new tab)`}
              >
                <FileText />
                Czech CV
              </a>
            </Button>
            <Button asChild variant="outline" size="icon">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <LinkedInIcon className="size-4.5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="icon">
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                title="Email"
              >
                <Mail className="size-4.5" />
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {highlights.map(({ text, icon: Icon }) => (
              <li key={text}>
                <Badge className="py-1.5 text-muted-foreground">
                  <Icon className="text-highlight" aria-hidden="true" />
                  {text}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <TraceCard />
      </Container>
    </section>
  )
}

/** The production request path as a vertical, dotted trace. */
function TraceCard() {
  return (
    <figure aria-labelledby="trace-caption" className="mx-auto w-full max-w-[30rem] lg:mr-0">
      <div className="relative">
        <Card className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4 text-xs font-semibold text-subtle-foreground">
            <span>UTB Assistant · request path</span>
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
          <Award className="text-highlight" aria-hidden="true" />
          NXP thesis award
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
