import { ArrowUpRight, Award, Plug } from 'lucide-react'
import { about, caseStudyPath, thesisLinks } from '@/content'
import { Container } from '@/components/container'
import { Link } from '@/components/router'
import { Section } from '@/components/section'
import { cn } from '@/lib/cn'
import { Card, IconBadge } from '@/ui/card'

export function AboutPage() {
  return (
    <article aria-labelledby="page-title">
      <header className="pt-14 pb-4 sm:pt-20">
        <Container>
          <h1
            id="page-title"
            tabIndex={-1}
            className="text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.05] font-extrabold tracking-tight focus:outline-none"
          >
            About me
          </h1>
          <div className="mt-6 grid max-w-[44rem] gap-4 text-lg leading-relaxed text-muted-foreground">
            {about.paragraphs.map((text, i) => (
              <p
                key={text.slice(0, 24)}
                className={cn(i === 0 && 'text-xl leading-relaxed font-medium text-foreground')}
              >
                {text}
              </p>
            ))}
          </div>
        </Container>
      </header>

      <Section id="strengths-title" title="What I bring">
        <ul className="grid gap-4 md:grid-cols-3">
          {about.strengths.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.title}>
                <Card className="h-full p-6">
                  <IconBadge>
                    <Icon />
                  </IconBadge>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  {'thesisLink' in item && thesisLinks.thesis && (
                    <a
                      href={thesisLinks.thesis}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-0.5 text-sm font-semibold text-highlight-strong underline decoration-tint-300 underline-offset-4 hover:decoration-highlight"
                    >
                      {item.thesisLink}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </Card>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section id="workflow-title" title="How I work">
        <Card className="bg-tint-50/80 p-6 ring-tint-100 sm:p-10">
          <h3 className="text-2xl font-extrabold tracking-tight">{about.workflow.title}</h3>
          <p className="mt-2 text-muted-foreground">{about.workflow.text}</p>

          <ol className="relative mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
            <span
              className="absolute top-5 right-[16.7%] left-[16.7%] hidden h-1 -translate-y-1/2 dotted-line-x md:block"
              aria-hidden="true"
            />
            {about.workflow.steps.map((step, i) => (
              <li
                key={step.title}
                className="relative flex gap-4 md:flex-col md:items-center md:text-center"
              >
                <span
                  className={cn(
                    'relative grid size-10 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-highlight shadow-sm ring-1 ring-tint-200',
                    i === about.workflow.steps.length - 1 &&
                      'bg-highlight text-white ring-highlight',
                  )}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h4 className="text-lg font-bold">{step.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:mx-auto md:max-w-[18rem]">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 flex items-center gap-2 border-t border-tint-100 pt-6 text-sm text-muted-foreground">
            <Plug className="size-4 shrink-0 text-highlight" aria-hidden="true" />
            {about.workflow.footnote}
          </p>
        </Card>
      </Section>

      <Section id="education-title" title="Education and languages">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Card className="p-6 sm:p-8">
            <h3 className="sr-only">Education</h3>
            <ol>
              {about.education.map((item, i) => {
                const last = i === about.education.length - 1
                return (
                  <li
                    key={item.degree}
                    className="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5"
                  >
                    {!last && (
                      <span
                        className="absolute top-7 bottom-1 left-[8px] w-1 dotted-line"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={cn(
                        'relative mt-1 size-5 rounded-full border-4 border-white shadow-[0_0_0_1px_var(--color-tint-200)]',
                        i === 0 ? 'bg-highlight' : 'bg-tint-200',
                      )}
                      aria-hidden="true"
                    />
                    <div className={cn(!last && 'pb-8')}>
                      <p className="text-sm font-medium text-subtle-foreground tabular-nums">
                        {item.period}
                      </p>
                      <h4 className="mt-1 text-lg font-bold tracking-tight">{item.degree}</h4>
                      <p className="text-muted-foreground">{item.school}</p>
                      {'thesis' in item && (
                        <Link
                          to={caseStudyPath}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-tint-50 px-3 py-1.5 text-xs font-semibold text-highlight-strong ring-1 ring-tint-200 transition-colors hover:bg-tint-100"
                        >
                          <Award className="size-3.5" aria-hidden="true" />
                          {item.thesis}
                        </Link>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </Card>

          <div className="grid content-start gap-4">
            <Card className="p-6">
              <h3 className="font-bold">Languages</h3>
              <ul className="mt-4 grid gap-4">
                {about.languages.map((lang) => (
                  <li key={lang.name}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-semibold">{lang.name}</span>
                      <span className="text-muted-foreground">
                        {lang.level}
                        {'note' in lang && ` (${lang.note})`}
                      </span>
                    </div>
                    <span className="mt-2 grid grid-cols-6 gap-1" aria-hidden="true">
                      {Array.from({ length: 6 }, (_, step) => (
                        <span
                          key={step}
                          className={cn(
                            'h-1.5 rounded-full',
                            step < lang.step ? 'bg-highlight' : 'bg-slate-900/[0.07]',
                          )}
                        />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-subtle-foreground">CEFR scale, A1 to C2</p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold">Away from the screen</h3>
              <ul className="mt-4 grid gap-3">
                {about.interests.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.name} className="flex items-center gap-3">
                      <IconBadge className="size-9 [&_svg]:size-4">
                        <Icon />
                      </IconBadge>
                      <div className="text-sm">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-muted-foreground">{item.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Card>
          </div>
        </div>
      </Section>
    </article>
  )
}
