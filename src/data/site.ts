// Gemeinsame Daten für Layout, Navigation und Footer.

export const site = {
  name: 'The Helena Flinn Chronicles',
  url: 'https://helenaflinn.com',
  author: 'Michael Sokolar',
  publisher: 'Little Lights Studio GmbH',
  defaultImage: '/images/books/hf1/hf1-ebook-cover.jpg',
  umamiId: '70f0e6f5-a651-4be1-962f-99bbe2065166',
}

// Codex-Seite (/codex) ist vorerst nicht verlinkt, kommt später gesondert (Miso, 03.12.2026).
// Höchstens 6 Punkte, in Seitenreihenfolge (Brief, Abschnitt 4).
export const nav = [
  { label: 'Books', href: '/#books' },
  { label: 'The World', href: '/#portal' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'About', href: '/#author' },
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
