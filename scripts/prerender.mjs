// Renders every page to static HTML at build time, so each address paints (and is indexable)
// before any JavaScript runs:  /  →  dist/index.html,  /about  →  dist/about.html (served at
// /about by Vercel's cleanUrls and by vite preview),  /404  →  dist/404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, prerenderPaths } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const marker = '<!--app-html-->'
if (!template.includes(marker)) {
  throw new Error(`prerender: "${marker}" not found in dist/index.html`)
}

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function outputFile(urlPath) {
  if (urlPath === '/') return path.join(dist, 'index.html')
  return path.join(dist, `${urlPath.slice(1)}.html`)
}

for (const urlPath of prerenderPaths) {
  const { html, title, description } = render(urlPath)
  const page = template
    .replace(marker, html)
    // Lets the client hydrate only when this HTML belongs to the address being viewed.
    .replace('<div id="root">', `<div id="root" data-path="${urlPath}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replaceAll(
      /(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*"/g,
      `$1${escapeHtml(description)}"`,
    )
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*"/, `$1${escapeHtml(title)}"`)

  const file = outputFile(urlPath)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, page)
  console.log(
    `prerender: ${urlPath} → ${path.relative(root, file)} (${(html.length / 1024).toFixed(1)} KiB)`,
  )
}

await rm(ssrDir, { recursive: true, force: true })
