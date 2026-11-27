import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { routes } from './content'
import { resolveRoute } from './lib/router'

/** Paths written to HTML files at build time. "/404" becomes dist/404.html. */
export const prerenderPaths = [...routes.map((route) => route.path), '/404']

/** Used only at build time by scripts/prerender.mjs. */
export function render(path: string) {
  const route = resolveRoute(path)
  const html = renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  )
  return { html, title: route.title, description: route.description }
}
