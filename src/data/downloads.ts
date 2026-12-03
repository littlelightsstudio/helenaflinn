// Alle Downloads an einer Stelle. Die Seite /downloads listet sie gruppiert,
// das Portal auf der Startseite zeigt als Fächer die ersten drei Handy-Motive mit `featured: true`
// (neueste zuerst eintragen).
// Neuer Wallpaper: Datei und -thumb.jpg nach public/downloads/wallpapers/, dann hier einen Eintrag.

export type Download = {
  file: string // Dateiname ohne .jpg in /downloads/wallpapers/
  title: string
  book: 1 | 2 | 3
  device: 'Phone' | 'Desktop'
  size: string // Auflösung der Originaldatei
  alt: string
  featured?: boolean
}

export const bookTitles: Record<number, string> = {
  1: 'Book 1 · Secrets of the Night',
  2: 'Book 2 · The Flickering Realms',
  3: 'Book 3 · Song of the Ancients',
}

export const wallpapers: Download[] = [
  { file: 'hf2-wallpaper-desktop-v1', title: 'The Flickering Realms I', book: 2, device: 'Desktop', size: '3840 × 2160', alt: 'Desktop wallpaper from The Flickering Realms' },
  { file: 'hf2-wallpaper-mobile-v1', title: 'The Flickering Realms I', book: 2, device: 'Phone', size: '1350 × 2400', alt: 'Phone wallpaper from The Flickering Realms', featured: true },
  { file: 'hf1-wallpaper-mobile', title: 'Secrets of the Night', book: 1, device: 'Phone', size: '1350 × 2400', alt: 'Phone wallpaper from Secrets of the Night', featured: true },
  { file: 'hf2-wallpaper-desktop-v2', title: 'The Flickering Realms II', book: 2, device: 'Desktop', size: '3840 × 2160', alt: 'Second desktop wallpaper from The Flickering Realms' },
  { file: 'hf2-wallpaper-mobile-v2', title: 'The Flickering Realms II', book: 2, device: 'Phone', size: '1350 × 2400', alt: 'Second phone wallpaper from The Flickering Realms', featured: true },
]

export const wallUrl = (d: Download) => `/downloads/wallpapers/${d.file}.jpg`
export const thumbUrl = (d: Download) => `/downloads/wallpapers/${d.file}-thumb.jpg`
