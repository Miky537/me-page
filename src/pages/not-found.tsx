import { Container } from '@/components/container'
import { Link } from '@/components/router'
import { Button } from '@/ui/button'

export function NotFoundPage() {
  return (
    <Container className="pt-20 pb-24 sm:pt-28 sm:pb-32">
      <h1
        id="page-title"
        tabIndex={-1}
        className="text-[clamp(2.5rem,6vw,4rem)] leading-tight font-extrabold tracking-tight focus:outline-none"
      >
        This page doesn’t exist
      </h1>
      <p className="mt-4 max-w-[32rem] text-lg text-muted-foreground">
        The address may have a typo, or the page has moved. Everything on this site is reachable
        from the homepage.
      </p>
      <Button asChild className="mt-8">
        <Link to="/">Go to the homepage</Link>
      </Button>
    </Container>
  )
}
