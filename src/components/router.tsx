import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import { RouterContext, normalizePath, resolveRoute, useRouter } from '@/lib/router'

/**
 * A small History API router. Every page is also prerendered to its own HTML file, so deep
 * links and reloads work without a server.
 */
export function RouterProvider({
  initialPath,
  children,
}: {
  initialPath: string
  children: ReactNode
}) {
  const [path, setPath] = useState(() => normalizePath(initialPath))
  const isFirstRender = useRef(true)

  const commit = useCallback((next: string) => {
    const update = () => {
      flushSync(() => setPath(next))
      window.scrollTo(0, 0)
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !reduceMotion) {
      const transition = document.startViewTransition(update)
      // Skipped transitions (e.g. a hidden tab) reject; the page has still switched.
      transition.ready.catch(() => {})
      transition.finished.catch(() => {})
    } else {
      update()
    }
  }, [])

  const navigate = useCallback(
    (to: string) => {
      const next = normalizePath(to)
      if (next === normalizePath(window.location.pathname)) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      window.history.pushState(null, '', next)
      commit(next)
    },
    [commit],
  )

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const onPopState = () => commit(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [commit])

  const route = useMemo(() => resolveRoute(path), [path])

  // Keep the head in sync; after client-side navigation, also move focus to the new heading.
  useEffect(() => {
    document.title = route.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description)
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    document.getElementById('page-title')?.focus({ preventScroll: true })
  }, [route])

  const value = useMemo(() => ({ route, navigate }), [route, navigate])
  return <RouterContext value={value}>{children}</RouterContext>
}

type LinkProps = ComponentProps<'a'> & { to: string }

/** An <a> that switches pages without a reload. Modified clicks still open a new tab. */
export function Link({ to, onClick, target, ...props }: LinkProps) {
  const { navigate } = useRouter()
  return (
    <a
      href={to}
      target={target}
      onClick={(event) => {
        onClick?.(event)
        const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        if (event.defaultPrevented || event.button !== 0 || modified || target) return
        event.preventDefault()
        navigate(to)
      }}
      {...props}
    />
  )
}
