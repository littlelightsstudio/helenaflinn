// Inhalte der Buchseiten (/secrets-of-the-night, /flickering-realms), 1:1 aus den alten Seiten übernommen.
// Vorlage: src/components/BookPage.astro.
import { links } from './site'

export type Review = { quote: string; source: string }
export type BookData = {
  slug: string
  no: string
  position: number
  title: string
  alternateName: string
  cover: string
  buy: string
  goodreads: string
  rating: { value: string; count: number; reviews: number }
  meta: { title: string; description: string }
  tagline: string
  heading: string
  synopsis: string[]
  details: { label: string; value: string }[]
  featured: Review
  endorsements?: Review[]
  readersLabel: string
  readers: Review[]
  fans: string[]
  cta: string
  isbn: { ebook: string; paperback: string; hardcover: string }
  datePublished: string
  pages?: number
  ldReview: { org: string; body: string }
}

export const fansText =
  'The Helena Flinn Chronicles will appeal to readers who enjoyed the mythology-infused adventure of Percy Jackson, the hidden creature sanctuaries of Fablehaven, and the magical society of Nevermoor. Like those series, it combines a relatable young protagonist with deep worldbuilding, but distinguishes itself through its Vienna setting, steampunk dream engineering, and a magic system grounded in science rather than prophecy.'

export const book1: BookData = {
  slug: 'secrets-of-the-night',
  no: 'Book One',
  position: 1,
  title: 'Helena Flinn and the Secrets of the Night',
  alternateName: 'Secrets of the Night',
  cover: '/images/books/hf1/hf1-ebook-cover.jpg',
  buy: links.book1,
  goodreads: links.goodreadsBook1,
  rating: { value: '4.45', count: 71, reviews: 63 },
  meta: {
    title: 'Secrets of the Night — Helena Flinn Chronicles Book 1 | Middle Grade Fantasy',
    description: "When 11-year-old Helena discovers goblins beneath Vienna, she's pulled into a world where dreams are engineered. A fantasy adventure for kids who loved Percy Jackson and Spiderwick Chronicles.",
  },
  tagline: 'What if your nightmares could escape into the real world?',
  heading: 'A hidden world runs on Nocturnal Energy, goblin ingenuity, and the dreams of sleeping children.',
  synopsis: [
    "When eleven-year-old Helena's sleepless nights turn dangerous, she discovers a hidden steampunk city beneath Vienna, where goblin engineers create human dreams. But something has gone wrong. A shadow is breaking through the system, turning dreams into living nightmares.",
    'Helena joins a new sleep therapy group in Vienna, expecting little. Then a desperate goblin appears in her room, introduces himself, and leads her into a world she never imagined existed beneath the streets she grew up on. Something ancient is breaking through the dream system. Helena, it turns out, is the only one who can stop it.',
    "If she fails, the nightmares won't stay in dreams. They'll destroy everything she loves.",
  ],
  details: [
    { label: 'Pages', value: '286 pages' },
    { label: 'Ages', value: '8 to 12 years' },
    { label: 'Published', value: 'November 2024' },
    { label: 'Formats', value: 'eBook, Paperback, Hardcover' },
  ],
  featured: {
    quote: "A wholly original work of middle grade fantasy fiction. The metaphorical conflicts of sleep and the timeless search for connection weave neatly in Sokolar's liminal prose, blurring the edges of reality with evocative language, clever world-building, and a captivating plot that readers of all ages will find enchanting.",
    source: 'The Independent Review of Books',
  },
  endorsements: [
    { quote: 'An enchanting blend of science, goblins, and dream magic that kids will love.', source: 'Matthew Olson-Roy, Writer & Teacher Librarian' },
    { quote: 'Full of intrigue and sure to delight young readers! A fascinating plot with relatable characters and themes of friendship and resilience.', source: 'Annalise Healey, Young Adult Author' },
    { quote: 'A magical and exciting adventure for middle-grade readers, enchanting, relatable, and brimming with imagination.', source: "Lindsay DeRollo, Children's Book Author & Illustrator" },
    { quote: 'An enchanting adventure about dreams, friendship, and belonging, the kind of book that makes you fall in love with reading all over again.', source: 'Mike Kren, Director & Screenwriter' },
  ],
  readersLabel: 'From Goodreads',
  readers: [
    { quote: 'This book is awesome! Gives me a Harry Potter vibe.', source: 'Mylene' },
    { quote: 'An adventure full of heart, imagination, and wonder.', source: 'Jordie' },
    { quote: 'Thrilling and suspenseful, but never too scary for its age group.', source: 'Hannah' },
    { quote: 'Weaves dream science into accessible fantasy. The Vienna setting works brilliantly.', source: 'Matthew' },
  ],
  fans: ['Percy Jackson', 'Fablehaven', 'Nevermoor', 'The Spiderwick Chronicles', 'City of Ember', 'Arlo Finch'],
  cta: 'Start the adventure.',
  isbn: { ebook: '978-3-9505606-2-6', paperback: '978-3-9505606-6-4', hardcover: '978-3-9505606-7-1' },
  datePublished: '2024-11-05',
  pages: 286,
  ldReview: {
    org: 'The Independent Review of Books',
    body: "A wholly original work of middle grade fantasy fiction. The metaphorical conflicts of sleep and the timeless search for connection weave neatly in Sokolar's liminal prose, blurring the edges of reality with evocative language, clever world-building, and a captivating plot that readers of all ages will find enchanting.",
  },
}

export const book2: BookData = {
  slug: 'flickering-realms',
  no: 'Book Two',
  position: 2,
  title: 'Helena Flinn and the Flickering Realms',
  alternateName: 'The Flickering Realms',
  cover: '/images/books/hf2/hf2-ebook-cover.jpg',
  buy: links.book2,
  goodreads: 'https://www.goodreads.com/book/show/244131128-helena-flinn-and-the-flickering-realms',
  rating: { value: '4.81', count: 16, reviews: 15 },
  meta: {
    title: 'Flickering Realms — Helena Flinn Chronicles Book 2 | Middle Grade Fantasy Series',
    description: "The dream goblins' world is fracturing. Helena must venture deeper beneath Vienna to save both realms. Book 2 of the middle-grade fantasy trilogy by Michael Sokolar. Ages 8-12.",
  },
  tagline: 'Nightmares were just the beginning. Now the dreams themselves are dying.',
  heading: 'The dream world is breaking. And only Helena and her friends can save it.',
  synopsis: [
    'Nearly a year has passed since Helena and the Nightmare Squad defeated the ancient evil haunting Vienna. Life has never been the same: she now slips between her world and the goblin city beneath it, helping her friends in the dream factories and finally knowing what it feels like to belong.',
    'But when a new dream takes a strange turn, Helena senses a deeper disturbance. Dream essences are losing their power. Nocturnal creatures are mutating. And troubling changes in the nocturnal wilderness all point to something unravelling at the heart of the dream world.',
    'Together with the Nightmare Squad and her goblin allies, Helena must uncover the truth before it is too late. Because this time, the danger is not just nightmares. It is the very fabric of dreams.',
  ],
  details: [
    { label: 'Ages', value: '8 to 12 years' },
    { label: 'Published', value: 'Autumn 2025' },
    { label: 'Formats', value: 'eBook, Paperback, Hardcover' },
    { label: 'Series', value: 'Book 2 of 3' },
  ],
  featured: {
    quote: 'The Helena Flinn Chronicles continue with magic, mystery, teamwork, and the power of dreams. I found the magic throughout the story to be imaginative and loved Noxy the Dusk Fawn, the perfect cute sidekick. The ending is jaw-dropping and will leave you with lots of questions and keen for the next in the Chronicles.',
    source: 'LoveReading4Kids — Indie Books We Love',
  },
  readersLabel: 'From Readers',
  readers: [
    { quote: 'An engaging read, this mixes science, steampunk, and fantasy well!', source: 'Bryony, Goodreads' },
    { quote: 'I have been eagerly awaiting this second book to follow along with the adventures of Helena and the Nightmare Squad!', source: 'ARC Reader' },
    { quote: 'An engaging read, great world building, a book to keep young minds busy.', source: 'Sarah-Louise Allen, Goodreads' },
  ],
  fans: ['Percy Jackson', 'Fablehaven', 'Nevermoor', 'City of Ember', 'The Spiderwick Chronicles'],
  cta: 'Continue the adventure.',
  isbn: { ebook: '978-3-9505606-1-9', paperback: '978-3-9505606-9-5', hardcover: '978-3-9505606-4-0' },
  datePublished: '2025-10-01',
  ldReview: {
    org: 'LoveReading4Kids',
    body: 'The Helena Flinn Chronicles continue with magic, mystery, teamwork, and the power of dreams. The ending is jaw-dropping and will leave you with lots of questions and keen for the next in the Chronicles.',
  },
}

// Trilogie-Leiste unten auf jeder Buchseite
export const trilogy = [
  { no: 'Book One', title: book1.title, cover: book1.cover, href: '/secrets-of-the-night', linkLabel: 'Details & reviews →', tease: 'Where it all begins. A hidden steampunk city. Goblin engineers. And one girl who holds the key between worlds.' },
  { no: 'Book Two', title: book2.title, cover: book2.cover, href: '/flickering-realms', linkLabel: 'Details & reviews →', tease: 'Dream essences are losing their power. Nocturnal creatures are mutating. And a shadowy enemy is at work. The ending changes everything.' },
  { no: 'Book Three · Early 2027', title: 'Helena Flinn and the Song of the Ancients', cover: null, href: '/arc', linkLabel: 'Read it early: join the ARC team →', tease: 'The trilogy reaches its conclusion. Coming early 2027.' },
]
