import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Container } from './container'

type Props = {
  id: string
  title: string
  /** One sentence under the heading. */
  lead?: string
  children: ReactNode
  className?: string
}

/** A titled block of a page. Every section shares this rhythm. */
export function Section({ id, title, lead, children, className }: Props) {
  return (
    <section aria-labelledby={id} className={cn('py-12 sm:py-16', className)}>
      <Container>
        <h2 id={id} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {lead && <p className="mt-3 max-w-[40rem] text-lg text-muted-foreground">{lead}</p>}
        <div className="mt-8 sm:mt-10">{children}</div>
      </Container>
    </section>
  )
}
