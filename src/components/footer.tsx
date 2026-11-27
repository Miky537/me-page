import { profile } from '@/content'
import { Container } from './container'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-7 text-sm text-subtle-foreground">
        <p>
          © {__BUILD_YEAR__} {profile.name}, {profile.location}
        </p>
      </Container>
    </footer>
  )
}
