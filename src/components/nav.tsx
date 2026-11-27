import { FileText } from 'lucide-react'
import { profile, routes } from '@/content'
import { useRouter } from '@/lib/router'
import { Button } from '@/ui/button'
import { segmentClass } from '@/ui/segment-class'
import { Segmented } from '@/ui/segmented'
import { Container } from './container'
import { Link } from './router'

export function Nav() {
  const { route } = useRouter()
  const items = routes.filter((item) => item.nav)
  const activeId = route.parent ?? route.id
  const activeIndex = items.findIndex((item) => item.id === activeId)

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/60 backdrop-blur-xl">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-1.5 px-3 sm:gap-4 sm:px-10">
        <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span
            className="grid size-7 place-items-center rounded-lg bg-primary text-[0.6875rem] font-extrabold text-tint-300 sm:size-8 sm:text-xs"
            aria-hidden="true"
          >
            MK
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Pages">
          <Segmented count={items.length} index={Math.max(activeIndex, 0)}>
            {items.map((item) => {
              const active = item.id === activeId
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  aria-current={item.id === route.id ? 'page' : active ? 'true' : undefined}
                  className={segmentClass(active)}
                >
                  {item.label}
                </Link>
              )
            })}
          </Segmented>
        </nav>

        <Button asChild size="sm" className="justify-self-end px-2.5 sm:px-3.5">
          <a
            href={profile.cv.en.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`CV (English, PDF, ${profile.cv.en.size}, opens in a new tab)`}
          >
            <FileText className="hidden sm:block" />
            CV
          </a>
        </Button>
      </Container>
    </header>
  )
}
