import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { normalizePath } from './lib/router'

const container = document.getElementById('root')
if (!container) throw new Error('#root not found')

const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs). Hydrate when the HTML belongs to this
// address; otherwise (dev server, or a host serving a fallback page) render from scratch.
const prerendered = container.dataset.path
if (prerendered && normalizePath(prerendered) === normalizePath(window.location.pathname)) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
