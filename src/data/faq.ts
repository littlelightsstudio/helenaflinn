// FAQ-Inhalte, 1:1 aus der alten faq.html übernommen. Antworten sind HTML.
// Das FAQPage-Schema (faqSchema) ist das ursprüngliche und wird unverändert ausgegeben.

export type FaqItem = { q: string; a: string; aside: string | null }
export const faq: { label: string; items: FaqItem[] }[] = [
  {
    "label": "About the Series",
    "items": [
      {
        "q": "What is The Helena Flinn Chronicles about?",
        "a": "<p>The Helena Flinn Chronicles is a <strong>middle-grade fantasy trilogy</strong> set in contemporary Vienna. Beneath the city, a hidden goblin civilization engineers human dreams using bioluminescent plants, steampunk machinery, and a natural force called <strong>Nocturnal Energy</strong>.</p>\n<p>When eleven-year-old Helena Flinn discovers this world, she learns that her chronic sleep problems are connected to abilities very few humans have ever had. The series follows her across three books as the dream system begins to fail and both worlds face collapse.</p>",
        "aside": "The Bureau notes that the phrase \"both worlds\" is, technically, inaccurate. There is one world. Most of it is simply not visible to the unassisted human eye."
      },
      {
        "q": "What age group is Helena Flinn written for?",
        "a": "<p>The series is written for readers aged <strong>8 to 12</strong> (middle grade). Themes include friendship, belonging, courage, and finding your place between two worlds. There are nightmares and moments of genuine tension, but nothing graphic or gratuitously frightening.</p>\n<p>While written for middle grade, the series is designed to appeal to readers of any age from 8 upward. Adult readers have responded particularly well.</p>",
        "aside": "The Bureau has received reports of adults reading the series \"for research purposes.\" The Bureau does not judge. The Bureau does, however, notice."
      },
      {
        "q": "What order should I read the books?",
        "a": "<p><strong>Book 1:</strong> <em><a href=\"/secrets-of-the-night\">Helena Flinn and the Secrets of the Night</a></em> (November 2024)</p>\n<p><strong>Book 2:</strong> <em><a href=\"/flickering-realms\">Helena Flinn and the Flickering Realms</a></em> (December 2025)</p>\n<p><strong>Book 3:</strong> Helena Flinn and the Song of the Ancients (early 2027), the final book of the trilogy</p>\n<p>The books should be read in order. Each builds directly on the previous one. Starting with Book 2 is not recommended and has historically produced confusion and, in at least one documented case, mild distress.</p>",
        "aside": null
      },
      {
        "q": "Is Helena Flinn similar to Harry Potter or Percy Jackson?",
        "a": "<p>Readers who enjoyed the hidden magical world of <strong>Harry Potter</strong> and the mythology-driven adventure of <strong>Percy Jackson</strong> have responded positively to the Helena Flinn Chronicles. The series shares their emphasis on worldbuilding, friendship, and a young protagonist discovering extraordinary abilities.</p>\n<p>It distinguishes itself through its <strong>Vienna setting</strong>, a magic system grounded in science rather than prophecy, and a storyworld where goblins are engineers, not villains. Goodreads reviewers have described it as giving \"warm Harry Potter vibes\" while being \"a wholly original work.\"</p>\n<p>Also recommended for fans of <strong>Fablehaven</strong>, <strong>Nevermoor</strong>, <strong>The Spiderwick Chronicles</strong>, and <strong>City of Ember</strong>.</p>",
        "aside": null
      }
    ]
  },
  {
    "label": "About the World",
    "items": [
      {
        "q": "What is Vinaborg?",
        "a": "<p><strong>Vinaborg</strong> is a goblin city hidden beneath the streets of Vienna. It is the industrial and cultural centre of the nocturnal world, home to the <strong>Vinaborg Dreamcraft Manufactory</strong> where human dreams are designed and produced. The city contains districts for commerce, education, engineering, and leisure. It has been operational for centuries.</p>",
        "aside": "Vinaborg does not appear on any human map. This is by design. The real estate implications alone would be catastrophic."
      },
      {
        "q": "How does dream engineering work?",
        "a": "<p>Dreams in the Helena Flinn universe are <strong>engineered products</strong>. Goblin dream engineers harvest bioluminescent plants and fungi from the nocturnal wilderness, process them into chemical solutions called <strong>Dream Essences</strong>, and combine these on a <strong>Dream Deck</strong> (a steampunk valve mixing board) with variables specific to each dreamer: species, age, emotional state, and intention.</p>\n<p>There are <strong>countless Dream Essences</strong>, each producing a specific emotional quality: Starblossom Nectar for wonder, Moonshade Dust for calm, Bellshade Powder for surprise, Murmurcap Essence for discovery, among many others. The resulting dream is delivered to the sleeper via <strong>Nocturnal Energy</strong>.</p>",
        "aside": "Dream engineers train for a minimum of four years at the Vinaborg Academy before being permitted to operate a Dream Deck unsupervised. Unsupervised operation prior to certification has, on three documented occasions, resulted in a goat appearing in someone's otherwise unremarkable dream about filing taxes."
      },
      {
        "q": "What is the Nocturne Codex?",
        "a": "<p>The <strong>Nocturne Codex</strong> is a classified field archive maintained by the IBMDN, containing entries on nocturnal creatures, flora, locations, technology, lore, and dream essences. It is compiled from expedition reports, laboratory records, and field journals spanning several centuries.</p>\n<p>A public subset is available in the <a href=\"/codex\">Nocturne Codex</a> on helenaflinn.com. Several entries remain sealed by order of the Bureau's senior council. The reasons for classification are not themselves classified, but they are not especially interesting, either.</p>",
        "aside": "The Codex has been in continuous operation for longer than most human institutions. It has never once been reorganised. The filing system is, by this point, essentially a form of cultural heritage."
      }
    ]
  },
  {
    "label": "About the Author",
    "items": [
      {
        "q": "Who is Michael Sokolar?",
        "a": "<p><strong>Michael Sokolar</strong> is an Austrian author and filmmaker based near Vienna. He is the CEO and Creative Director of <a href=\"https://michaelsokolar.com\" target=\"_blank\" rel=\"noopener\">Little Lights Studio GmbH</a>, a brand film studio he founded in 2014. The Helena Flinn Chronicles is his debut novel series. He writes under his own name and publishes through Little Lights Studio.</p>",
        "aside": "The Bureau is not in a position to confirm or deny the author's level of access to classified nocturnal world materials. His accuracy, however, has been noted internally."
      },
      {
        "q": "Is Michael Sokolar available for school visits?",
        "a": "<p>Yes. Michael is available for school and library visits to talk about the storyworld, the writing process, and creative storytelling. Sessions can be tailored for different age groups and class sizes.</p>\n<p>Inquiries can be made through the <a href=\"/#contact\">contact form</a> on helenaflinn.com.</p>",
        "aside": "The Bureau encourages early booking. Dream-related presentations tend to generate a volume of follow-up questions that is, by any reasonable standard, considerable."
      }
    ]
  },
  {
    "label": "For Parents & Educators",
    "items": [
      {
        "q": "Is Helena Flinn appropriate for my child?",
        "a": "<p>The series is designed for ages <strong>8-12</strong>. The core themes are friendship, self-discovery, and courage. There is no violence, no romantic content, and no language concerns.</p>\n<p>The series explores what nightmares are, why they happen, and how to face them. It helps young readers understand and deal with difficult dreams rather than fear them. Several parents have noted that the books helped their children think about sleep and dreams more positively.</p>",
        "aside": "The Bureau has no official position on bedtime. It does, however, note that adequate sleep improves dream reception quality considerably."
      },
      {
        "q": "Are there classroom resources available?",
        "a": "<p>Yes. The <a href=\"/teachers\">Young Explorers Programme</a> offers free classroom resources for both books: a discussion guide for all 16 reading sequences with vocabulary for English learners, STEM connections, classroom activities and four printable PDFs, including two student worksheets.</p>\n<p>Michael Sokolar also visits schools and libraries. To arrange a visit, <a href=\"/#contact-visit\">get in touch</a>.</p>",
        "aside": "The Bureau's Education Liaison Office has observed that children who encounter dream engineering in a classroom setting ask, on average, forty-seven percent more questions than anticipated. Lesson plans should be adjusted accordingly."
      }
    ]
  }
]

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is The Helena Flinn Chronicles about?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Helena Flinn Chronicles is a middle-grade fantasy trilogy set in contemporary Vienna. Beneath the city, a hidden goblin civilization engineers human dreams using bioluminescent plants, steampunk machinery, and a natural force called Nocturnal Energy. When eleven-year-old Helena Flinn discovers this world, she learns her chronic sleep problems are connected to abilities very few humans have ever had. The series follows her across three books as the dream system begins to fail and both worlds face collapse."
      }
    },
    {
      "@type": "Question",
      "name": "What age group is Helena Flinn written for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The series is written for readers aged 8 to 12 (middle grade). Themes include friendship, belonging, courage, and finding your place between two worlds. While written for middle grade, the series is designed to appeal to readers of any age from 8 upward. Adult readers have responded particularly well."
      }
    },
    {
      "@type": "Question",
      "name": "What order should I read the Helena Flinn books?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Book 1: Helena Flinn and the Secrets of the Night (November 2024). Book 2: Helena Flinn and the Flickering Realms (December 2025). Book 3: Helena Flinn and the Song of the Ancients (early 2027), the final book of the trilogy. The books should be read in order."
      }
    },
    {
      "@type": "Question",
      "name": "Is Helena Flinn similar to Harry Potter or Percy Jackson?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Readers who enjoyed the hidden magical world of Harry Potter and the mythology-driven adventure of Percy Jackson have responded positively to the Helena Flinn Chronicles. The series shares their emphasis on worldbuilding, friendship, and a young protagonist discovering extraordinary abilities. It distinguishes itself through its Vienna setting, a magic system grounded in science rather than prophecy, and a storyworld where goblins are engineers, not villains."
      }
    },
    {
      "@type": "Question",
      "name": "How does dream engineering work in Helena Flinn?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dreams in the Helena Flinn universe are engineered products. Goblin dream engineers harvest bioluminescent plants and fungi from the nocturnal wilderness, process them into Dream Essences, and combine these on a Dream Deck with variables specific to each dreamer. There are countless Dream Essences, each producing a specific emotional quality: Starblossom Nectar for wonder, Moonshade Dust for calm, Bellshade Powder for surprise."
      }
    },
    {
      "@type": "Question",
      "name": "What is Vinaborg?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vinaborg is a goblin city hidden beneath the streets of Vienna. It is the industrial and cultural centre of the nocturnal world, home to the Vinaborg Dreamcraft Manufactory where human dreams are designed and produced. It has been operational for centuries."
      }
    },
    {
      "@type": "Question",
      "name": "Who is Michael Sokolar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Michael Sokolar is an Austrian author and filmmaker based near Vienna. He is the CEO and Creative Director of Little Lights Studio GmbH, a brand film studio founded in 2014. The Helena Flinn Chronicles is his debut novel series."
      }
    },
    {
      "@type": "Question",
      "name": "Is Helena Flinn appropriate for my child?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The series is designed for ages 8-12. Core themes are friendship, self-discovery, and courage. The series explores what nightmares are, why they happen, and how to face them, helping young readers understand and deal with difficult dreams. There is no violence, no romantic content, and no language concerns."
      }
    },
    {
      "@type": "Question",
      "name": "Is Michael Sokolar available for school visits?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Michael regularly visits schools and libraries to talk about the storyworld, the writing process, and creative storytelling. Inquiries can be made through the contact form at helenaflinn.com."
      }
    }
  ]
}
