import { FileText, Mail } from 'lucide-react'
import { highlights, profile, type Photo } from '@/content'
import { cn } from '@/lib/cn'
import { Badge } from '@/ui/badge'
import { Button } from '@/ui/button'
import { Container } from './container'
import { LinkedInIcon } from './icons'

export function Hero() {
  return (
    <section aria-labelledby="page-title" className="pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-20">
      <Container
        className={cn(
          'grid items-center gap-10 lg:gap-16',
          profile.photo && 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]',
        )}
      >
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

        {profile.photo && <Portrait photo={profile.photo} />}
      </Container>
    </section>
  )
}

/** Small and above the name on phones, a large portrait beside the text on desktop. */
function Portrait({ photo }: { photo: Photo }) {
  return (
    <div className="relative order-first w-32 sm:w-40 lg:order-none lg:ml-auto lg:w-full lg:max-w-[24rem]">
      <span
        className="absolute -inset-4 rounded-[3rem] bg-tint-100 blur-2xl lg:-inset-8"
        aria-hidden="true"
      />
      <picture>
        {photo.squareSrc && <source media="(min-width: 64rem)" srcSet={photo.src} />}
        <img
          src={photo.squareSrc ?? photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          fetchPriority="high"
          style={{ objectPosition: photo.position }}
          className="relative aspect-square w-full rounded-3xl object-cover shadow-float ring-1 ring-tint-200 lg:aspect-[4/5] lg:rounded-[2rem]"
        />
      </picture>
    </div>
  )
}
