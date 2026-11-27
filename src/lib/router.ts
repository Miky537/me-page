import { createContext, useContext } from 'react'
import { notFound, routes, type Route } from '@/content'

export type Router = {
  route: Route
  navigate: (to: string) => void
}

export const RouterContext = createContext<Router | null>(null)

export function useRouter(): Router {
  const router = useContext(RouterContext)
  if (!router) throw new Error('useRouter must be used inside <RouterProvider>')
  return router
}

/** "/About/" → "/about". Keeps the root as "/". */
export function normalizePath(path: string): string {
  const clean = path.split(/[?#]/)[0]?.toLowerCase().replace(/\/+$/, '') ?? ''
  return clean === '' ? '/' : clean
}

export function resolveRoute(path: string): Route {
  const normalized = normalizePath(path)
  const match = routes.find((route) => route.path === normalized)
  return match ?? { id: 'not-found', path: normalized, label: 'Not found', nav: false, ...notFound }
}
