import { ArrowUpRight, Award, ChevronLeft, GraduationCap } from 'lucide-react'
import { atAGlance, caseStudy, decisions, results, thesisLinks } from '@/content'
import { Container } from '@/components/container'
import { DemoMedia } from '@/components/demo-media'
import { Pipeline } from '@/components/pipeline'
import { Link } from '@/components/router'
import { Section } from '@/components/section'
import { TraceCard } from '@/components/trace-card'
import { cn } from '@/lib/cn'
import { Badge } from '@/ui/badge'
import { Button } from '@/ui/button'
import { Card, IconBadge } from '@/ui/card'

export function CaseStudyPage() {
  const { models } = results

  return (
    <article aria-labelledby="page-title">
      <header className="pt-14 pb-10 sm:pt-20">
        <Container>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-subtle-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
          <div className="mt-6 grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="primary">
                  <GraduationCap aria-hidden="true" />
                  {caseStudy.meta[0]}
                </Badge>
                <Badge variant="primary">
                  <Award aria-hidden="true" />
                  {caseStudy.meta[1]}
                </Badge>
              </div>
              <h1
                id="page-title"
                tabIndex={-1}
                className="mt-5 text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.05] font-extrabold tracking-tight focus:outline-none"
              >
                {caseStudy.title}
              </h1>
              <p className="mt-5 max-w-[44rem] text-lg leading-relaxed text-muted-foreground">
                {caseStudy.summary}
              </p>
              <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
                {caseStudy.stack.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
              {(thesisLinks.thesis || thesisLinks.award) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {thesisLinks.thesis && (
                    <Button asChild variant="outline" size="sm">
                      <a href={thesisLinks.thesis} target="_blank" rel="noopener noreferrer">
                        Read the thesis
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  {thesisLinks.award && (
                    <Button asChild variant="outline" size="sm">
                      <a href={thesisLinks.award} target="_blank" rel="noopener noreferrer">
                        NXP award
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>
            <TraceCard />
          </div>
        </Container>
      </header>

      <Container>
        <Card className="p-3 sm:p-4">
          <DemoMedia className="[&_figcaption]:px-2 [&_figcaption]:pb-1" />
        </Card>
      </Container>

      <Section id="problem-title" title="The problem">
        <Card className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div className="grid content-start gap-4 text-lg leading-relaxed text-muted-foreground">
            {caseStudy.problem.map((text, i) => (
              <p key={text.slice(0, 24)} className={cn(i === 0 && 'text-foreground')}>
                {text}
              </p>
            ))}
          </div>
          <ul className="grid content-start gap-5 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            {caseStudy.requirements.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.title} className="flex gap-4">
                  <IconBadge>
                    <Icon />
                  </IconBadge>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Card>
      </Section>

      <Section
        id="flow-title"
        title="How it works"
        lead="Two pipelines share one Qdrant collection: one indexes the website, the other answers questions."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
          <Card className="p-6 sm:p-10">
            <Pipeline />
          </Card>
          <Card className="h-fit p-6 lg:sticky lg:top-24">
            <h3 className="font-bold">At a glance</h3>
            <ul className="mt-4 grid gap-3">
              {atAGlance.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-highlight"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section id="results-title" title="Results">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.stats.map((stat) => (
            <Card key={stat.label} className="flex flex-col p-6">
              <dt className="font-semibold">{stat.label}</dt>
              <dd className="-order-1 mb-2 text-4xl font-extrabold tracking-tight text-highlight">
                {stat.value}
              </dd>
              <dd className="mt-2 text-sm leading-relaxed text-subtle-foreground">{stat.detail}</dd>
            </Card>
          ))}
        </dl>

        <Card className="mt-4 p-6 sm:p-8">
          <figure>
            <figcaption>
              <h3 className="text-lg font-bold">{models.title}</h3>
              <p className="mt-1.5 max-w-[44rem] text-sm leading-relaxed text-muted-foreground">
                {models.text}
              </p>
            </figcaption>
            <table className="mt-6 w-full border-collapse">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">Faithful answers</th>
                </tr>
              </thead>
              <tbody>
                {models.rows.map((row) => {
                  const chosen = 'chosen' in row && row.chosen
                  return (
                    <tr key={row.model}>
                      <th
                        scope="row"
                        className="w-px py-2.5 pr-6 text-left text-sm font-semibold whitespace-nowrap"
                      >
                        {row.model}
                        {chosen && (
                          <span className="ml-2 text-xs font-medium text-highlight">
                            production
                          </span>
                        )}
                      </th>
                      <td className="py-2.5">
                        <div className="flex items-center gap-4">
                          <span
                            className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-900/[0.06]"
                            aria-hidden="true"
                          >
                            <span
                              className={cn(
                                'block h-full rounded-full bg-tint-200',
                                chosen && 'bg-highlight',
                              )}
                              style={{ width: `${row.faithful}%` }}
                            />
                          </span>
                          <span className="w-14 text-right text-sm font-bold tabular-nums">
                            {row.faithful.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="mt-4 text-xs leading-relaxed text-subtle-foreground">{models.note}</p>
          </figure>
        </Card>

        {thesisLinks.thesis && (
          <p className="mt-6 text-sm text-muted-foreground">
            Full methodology, ablations and the limits of the LLM judge are in the{' '}
            <a
              href={thesisLinks.thesis}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-highlight-strong underline decoration-tint-300 underline-offset-4 hover:decoration-highlight"
            >
              thesis
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            .
          </p>
        )}
      </Section>

      <Section id="decisions-title" title="Decisions that mattered">
        <ul className="grid gap-4 md:grid-cols-3">
          {decisions.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.title}>
                <Card className="h-full p-6">
                  <IconBadge>
                    <Icon />
                  </IconBadge>
                  <h3 className="mt-5 text-lg leading-snug font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Card>
              </li>
            )
          })}
        </ul>
      </Section>
    </article>
  )
}
