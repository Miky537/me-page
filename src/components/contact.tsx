import { FileText } from 'lucide-react'
import { profile } from '@/content'
import { Button } from '@/ui/button'
import { Container } from './container'
import { CopyEmail } from './copy-email'
import { LinkedInIcon } from './icons'

/** Contact card at the bottom of every page. */
export function Contact() {
  return (
    <section aria-labelledby="contact-title" className="pt-6 pb-16 sm:pb-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white shadow-card sm:px-12 sm:py-16">
          <div
            className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_26rem_at_100%_0%,color-mix(in_srgb,var(--color-tint-300)_32%,transparent),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <h2 id="contact-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Let’s talk
              </h2>
              <p className="mt-4 max-w-[34rem] text-lg text-white/80">
                Questions about my work or projects? Email or LinkedIn both work.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-xl font-bold break-all underline decoration-white/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-white focus-visible:outline-white sm:text-2xl"
                >
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild variant="inverse">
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
              <Button asChild variant="inverse-outline">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon className="size-4" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
