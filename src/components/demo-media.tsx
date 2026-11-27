import { Play } from 'lucide-react'
import { demo } from '@/content'
import { cn } from '@/lib/cn'

const captions = {
  live: 'Recorded on the deployed system (GCP VM, NVIDIA L4).',
  mock: 'UI demo with prepared answers. This is not the live system.',
} as const

const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src)

export function DemoMedia({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div
        className="relative overflow-hidden rounded-xl bg-slate-50 ring-1 ring-border"
        style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
      >
        {demo.src === null ? (
          <Placeholder />
        ) : isVideo(demo.src) ? (
          <video
            className="size-full object-cover"
            src={demo.src}
            width={demo.width}
            height={demo.height}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={demo.alt}
          />
        ) : (
          <img
            className="size-full object-cover"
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
