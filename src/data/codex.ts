// Sprungziel eines Codex-Eintrags: /codex#dusk-fawn öffnet die Akte direkt.
// Wird von der Codex-Seite und der Portal-Vorschau auf der Startseite genutzt.
export const codexSlug = (name: string) =>
  name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
