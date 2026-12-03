// @ts-check
import { defineConfig } from 'astro/config'

// Nur statische Ausgabe, kein SSR-Adapter (siehe docs/redesign-brief.md, Abschnitt 7).
export default defineConfig({
  site: 'https://helenaflinn.com',
  output: 'static',
  // faq.astro wird zu faq.html. Express liefert es unter /faq und /faq.html aus,
  // so bleiben alle bestehenden URLs gültig.
  build: { format: 'file' },
  trailingSlash: 'never',
  vite: {
    // Astro braucht cookie@2, Express 4 bringt cookie@0.7 im Wurzelordner mit.
    // Ohne Bündeln würde der Prerender-Schritt die falsche Version laden.
    resolve: { noExternal: ['cookie'] },
    server: {
      // Bei `npm run dev` gehen Formular- und Config-Aufrufe an den lokalen Express (npm run dev:server)
      proxy: { '/api': 'http://localhost:3000' },
    },
  },
})
