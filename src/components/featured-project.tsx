import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { caseStudyPath, featured } from '@/content'
import { Badge } from '@/ui/badge'
import { Button } from '@/ui/button'
import { Card } from '@/ui/card'
import { DemoMedia } from './demo-media'
import { Link } from './router'

type Props = {
  /** id of the card's heading, for aria-labelledby on the surrounding section. */
  titleId: string
  /** Extra action next to the case-study button. */
  secondaryAction?: ReactNode
}

/** UTB Assistant as a large card with the demo recording. */
export function FeaturedProject({ titleId, secondaryAction }: Props) {
  return (
    <Card className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <Badge variant="primary">Featured project</Badge>
        <h2 id={titleId} className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {featured.title}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{featured.summary}</p>
        <ul className="mt-6 grid gap-2.5">
          {featured.facts.map((fact) => (
            <li key={fact} className="flex gap-3 text-sm font-medium">
              <span
                className="mt-1.5 size-2 shrink-0 rounded-full bg-highlight"
                aria-hidden="true"
              />
              {fact}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to={caseStudyPath}>
              Read the case study
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          {secondaryAction}
        </div>
      </div>
      <DemoMedia />
    </Card>
  )
}
