// Gemeinsame Daten für Layout, Navigation und Footer.

export const site = {
  name: 'The Helena Flinn Chronicles',
  url: 'https://helenaflinn.com',
  author: 'Michael Sokolar',
  publisher: 'Little Lights Studio GmbH',
  // Vorschaubild beim Teilen (1200×630, JPG). Quelle: images-src/brand-share/. Bei neuer Version Dateinamen hochzählen (Facebook/WhatsApp cachen nach Adresse).
  defaultImage: '/images/share/helenaflinn-2.jpg',
  umamiId: '70f0e6f5-a651-4be1-962f-99bbe2065166',
}

// Höchstens 6 Punkte, in Seitenreihenfolge (Brief, Abschnitt 4).
export const nav = [
  { label: 'Books', href: '/#books' },
  { label: 'The World', href: '/#portal' },
  { label: 'Codex', href: '/codex' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'Teachers', href: '/teachers' },
  { label: 'Newsletter', href: '/#newsletter' },
]

export const links = {
  series: 'https://mybook.to/helena-flinn-chronicle',
  book1: 'https://mybook.to/helena-flinn-SotN',
  book2: 'https://mybook.to/helena-flinn-tfr',
  authorSite: 'https://michaelsokolar.com',
  instagram: 'https://www.instagram.com/michael_sokolar_author/',
  facebook: 'https://www.facebook.com/michaelsokolar.author/',
  goodreads: 'https://www.goodreads.com/series/430828-the-helena-flinn-chronicles',
  goodreadsBook1: 'https://www.goodreads.com/book/show/219878883-helena-flinn-and-the-secrets-of-the-night',
  codex: '/codex',
}
