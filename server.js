/**
 * helenaflinn.com — Express server.
 *
 * Liefert die von Astro gebaute Seite aus dist/ aus (npm run build) und
 * stellt die API bereit. Der Repo-Ordner selbst wird nie ausgeliefert,
 * Server-Code und Werkzeuge sind damit nicht erreichbar. Trust-Proxy ist auf 1
 * gesetzt damit Coolify/Traefik richtige Client-IPs durchreichen kann.
 * Erweiterungspunkt für API-Routes: einfach app.use('/api', ...) ergänzen.
 */
import express from 'express'
import compression from 'compression'
import { fileURLToPath } from 'node:url'
import { dirname, join, extname, sep } from 'node:path'
import { existsSync } from 'node:fs'
import { subscribeRouter } from './lib/subscribe.js'
import { metaConfig } from './lib/meta.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT) || 3000
const DIST = join(__dirname, 'dist')
const NOT_FOUND = join(DIST, '404.html')

if (!existsSync(NOT_FOUND)) {
  console.error('dist/ fehlt. Zuerst bauen: npm run build')
  process.exit(1)
}

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1)

app.use(compression())

// Health-Check für Coolify
app.get('/health', (_req, res) => res.json({ ok: true }))

// API: Newsletter und ARC-Bewerbung (Turnstile + MailerLite), siehe lib/subscribe.js
// Pixel-ID für tracking.js (Coolify-Variable META_PIXEL_ID), siehe lib/meta.js
app.get('/api/config', metaConfig)
app.use('/api', subscribeRouter())

// Noch nicht veröffentlicht: /teachers geht erst nach dem Relaunch live (Miso, 03.12.2026).
// Zum Freischalten diese Liste leeren und Nav-Link in src/data/site.ts sowie Sitemap ergänzen.
const UNRELEASED = [/^\/teachers(\.html)?\/?$/, /^\/downloads\/teachers\//]
app.use((req, res, next) => {
  if (UNRELEASED.some((re) => re.test(req.path))) return res.status(404).sendFile(NOT_FOUND)
  next()
})

// Umgezogene Seiten
app.get('/test/codex.html', (_req, res) => res.redirect(301, '/codex'))

// Seiten, deren Name auch ein Ordner ist (/downloads: Seite downloads.html und Ordner downloads/):
// express.static würde auf /downloads/ umleiten. Gibt es <pfad>.html, wird die Seite ausgeliefert.
app.get(/^\/[a-z0-9-]+$/, (req, res, next) => {
  const file = join(DIST, `${req.path}.html`)
  if (!file.startsWith(DIST + sep) || extname(req.path) || !existsSync(file)) return next()
  res.setHeader('Cache-Control', 'public, max-age=600')
  res.sendFile(file)
})

// Static serving aus dist/ (Astro-Build).
//  - extensions: 'html' → /faq matcht /faq.html
//  - HTML-Files mit kurzer Cache-Time (10 Min) damit Updates schnell durchgreifen
//  - /_astro/ enthält Dateinamen mit Hash, darf ein Jahr gecacht werden
//  - Andere Assets via ETag (Express-Default) revalidieren ohne harte TTL
app.use(
  express.static(DIST, {
    extensions: ['html'],
    setHeaders(res, path) {
      if (path.endsWith('.html')) {
        res.setHeader('Cache-Control', 'public, max-age=600')
      } else if (path.includes('/_astro/')) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      }
    },
  }),
)

// 404-Fallback auf die existierende 404.html
app.use((_req, res) => {
  res.status(404).sendFile(NOT_FOUND)
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`helenaflinn.com listening on :${PORT}`)
})
