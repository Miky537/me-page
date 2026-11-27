import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { demo } from '@/content'
import { cn } from '@/lib/cn'

const captions = {
  live: 'Recorded on the deployed system (GCP VM, NVIDIA L4).',
  mock: 'UI demo with prepared answers. This is not the live system.',
} as const

const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src)
const isPortrait = demo.height > demo.width

// Portrait recordings keep their own shape, centred and never larger than their real size.
const mediaClass = isPortrait
  ? 'h-full w-auto max-w-full rounded-lg shadow-float ring-1 ring-border'
  : 'size-full object-cover'
const mediaStyle = isPortrait
  ? { aspectRatio: `${demo.width} / ${demo.height}`, maxHeight: demo.height }
  : undefined

export function DemoMedia({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden rounded-xl bg-tint-50/70 ring-1 ring-border',
          isPortrait && 'h-[clamp(28rem,68vh,42rem)] p-4 sm:p-6',
        )}
        style={isPortrait ? undefined : { aspectRatio: `${demo.width} / ${demo.height}` }}
      >
        {demo.src === null ? (
          <Placeholder />
        ) : isVideo(demo.src) ? (
          <DemoVideo src={demo.src} />
        ) : (
          <img
            className={mediaClass}
            style={mediaStyle}
            src={demo.src}
            width={demo.width}
            height={demo.height}
            alt={demo.alt}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <figcaption className="mt-3 text-sm text-subtle-foreground">
        {demo.src === null
          ? 'A screen recording of the assistant will go here.'
          : captions[demo.kind]}
      </figcaption>
    </figure>
  )
}

/**
 * Silent, looping recording. Plays only while on screen and never on its own for visitors who
 * prefer reduced motion; the button pauses and resumes it (WCAG 2.2.2).
 */
function DemoVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !pausedByUser.current) {
          video.play().catch(() => {})
        } else if (!entry?.isIntersecting) {
          video.pause()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      pausedByUser.current = false
      video.play().catch(() => {})
    } else {
      pausedByUser.current = true
      video.pause()
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        className={mediaClass}
        style={mediaStyle}
        src={src}
        poster={demo.poster}
        width={demo.width}
        height={demo.height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={demo.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={togglePlayback}
        className="absolute right-3 bottom-3 inline-flex h-9 items-center gap-2 rounded-full bg-white/90 px-3.5 text-sm font-semibold shadow-float ring-1 ring-border backdrop-blur-sm transition-colors hover:bg-white"
      >
        {playing ? (
          <Pause className="size-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="size-4 fill-current" aria-hidden="true" />
        )}
        {playing ? 'Pause' : 'Play'}
        <span className="sr-only"> the demo recording</span>
      </button>
    </>
  )
}

/** Shown until a recording is set in content.ts: a wireframe of the chat, not a fake conversation. */
function Placeholder() {
  const skeletonLine = 'h-2 rounded-full bg-slate-200'
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="absolute inset-[9%_8%_8%] flex flex-col gap-[4%] sm:inset-[10%_12%_9%]"
        aria-hidden="true"
      >
        <span className="h-[10%] w-[40%] self-end rounded-xl bg-primary/80" />
        <span className="grid h-[36%] w-[66%] content-center gap-[12%] rounded-xl bg-white px-[4%] shadow-sm ring-1 ring-border">
          <i className={skeletonLine} />
          <i className={cn(skeletonLine, 'w-[86%]')} />
          <i className={cn(skeletonLine, 'w-[58%]')} />
        </span>
        <span className="flex h-[7%] gap-[2%]">
          <i className="w-[18%] rounded-full bg-white ring-1 ring-tint-100" />
          <i className="w-[18%] rounded-full bg-white ring-1 ring-tint-100" />
        </span>
        <span className="mt-auto h-[11%] rounded-xl bg-white shadow-sm ring-1 ring-border" />
      </div>

      <p className="relative inline-flex items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2 text-sm font-semibold shadow-float ring-1 ring-border">
        <span
          className="grid size-7 place-items-center rounded-full bg-primary text-white"
          aria-hidden="true"
        >
          <Play className="size-3.5 fill-current" />
        </span>
        Demo recording coming soon
      </p>
    </div>
  )
}
