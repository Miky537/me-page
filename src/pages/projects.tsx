import { Lock } from 'lucide-react'
import { otherProjects } from '@/content'
import { Container } from '@/components/container'
import { FeaturedProject } from '@/components/featured-project'
import { Badge } from '@/ui/badge'
import { Card } from '@/ui/card'
import { InfoTip } from '@/ui/info-tip'

export function ProjectsPage() {
  return (
    <article aria-labelledby="page-title" className="pt-14 pb-12 sm:pt-20 sm:pb-16">
      <Container>
        <h1
          id="page-title"
          tabIndex={-1}
          className="text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.05] font-extrabold tracking-tight focus:outline-none"
        >
          Projects
        </h1>
        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-muted-foreground">
          From a Czech RAG system built end to end to frontends for live TV broadcasting.
        </p>

        <div className="mt-10">
          <FeaturedProject titleId="featured-title" />
        </div>

        <section aria-labelledby="more-title" className="mt-16">
          <h2 id="more-title" className="text-2xl font-extrabold tracking-tight">
            More work
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {otherProjects.map((project) => (
              <li key={project.id}>
                <Card className="flex h-full flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-highlight">{project.kind}</p>
                    <span className="flex items-center gap-2">
                      {project.status && (
                        <Badge variant="primary" className="py-1">
                          <span
                            className="size-1.5 rounded-full bg-highlight motion-safe:animate-pulse"
                            aria-hidden="true"
                          />
                          {project.status}
                        </Badge>
                      )}
                      {project.info && (
                        <InfoTip label={`${project.info.title}?`} title={project.info.title}>
                          {project.info.paragraphs.map((text) => (
                            <p key={text.slice(0, 24)}>{text}</p>
                          ))}
                        </InfoTip>
                      )}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg leading-snug font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Badge className="py-1">{tag}</Badge>
                      </li>
                    ))}
                  </ul>
                  {project.note && (
                    <p className="mt-4 flex items-center gap-1.5 border-t border-border pt-4 text-xs text-subtle-foreground">
                      <Lock className="size-3.5" aria-hidden="true" />
                      {project.note}
                    </p>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </article>
  )
}
