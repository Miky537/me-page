import { experience, skills } from '@/content'
import { Container } from '@/components/container'
import { FeaturedProject } from '@/components/featured-project'
import { Hero } from '@/components/hero'
import { Link } from '@/components/router'
import { Section } from '@/components/section'
import { cn } from '@/lib/cn'
import { Button } from '@/ui/button'
import { Badge } from '@/ui/badge'
import { Card, IconBadge } from '@/ui/card'

export function HomePage() {
  return (
    <>
      <Hero />

      <section aria-labelledby="featured-title" className="py-12 sm:py-16">
        <Container>
          <FeaturedProject
            titleId="featured-title"
            secondaryAction={
              <Button asChild variant="outline">
                <Link to="/projects">All projects</Link>
              </Button>
            }
          />
        </Container>
      </section>

      <Section id="skills-title" title="What I work with">
        <ul className="grid gap-4 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = group.icon
            return (
              <li key={group.title}>
                <Card className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <IconBadge>
                      <Icon />
                    </IconBadge>
                    <h3 className="text-lg font-bold tracking-tight">{group.title}</h3>
                  </div>
                  {'text' in group && (
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {group.text}
                    </p>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={group.title}>
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge className="max-w-full py-1 whitespace-normal">{item}</Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section id="experience-title" title="Experience">
        <Card className="p-6 sm:p-10">
          <ol className="relative">
            {experience.map((item, i) => {
              const last = i === experience.length - 1
              return (
                <li
                  key={`${item.company}-${item.role}`}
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
                  <div className={cn(!last && 'pb-10')}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="text-lg font-bold tracking-tight">
                        {item.role}
                        <span className="font-semibold text-subtle-foreground">
                          {' '}
                          at {item.company}, {item.place}
                        </span>
                      </h3>
                      <p className="text-sm font-medium text-subtle-foreground tabular-nums">
                        {item.period}
                      </p>
                    </div>
                    <p className="mt-2 max-w-[44rem] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Card>
      </Section>
    </>
  )
}
