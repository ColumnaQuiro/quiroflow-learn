import clips from '~/data/clips.json'

// schema.org data for the ::help-video clips of an article, so search engines
// know there is a video, what it shows and where its file is. The upload day
// (which Google requires) and the length come from app/data/clips.json,
// written by scripts/clip-facts.mjs; a clip missing there is left out rather
// than given an invented date.
const FACTS = clips as Record<string, { uploaded: string; seconds: number }>

export function videoObjects(markdown: string, article: { title: string; description: string }, base: string) {
  const seen = new Set<string>()
  const out: Record<string, unknown>[] = []
  for (const [, props] of markdown.matchAll(/^::help-video\{(.*)\}\s*$/gm)) {
    const clip = /\bclip="([^"]+)"/.exec(props!)?.[1]
    const facts = clip ? FACTS[clip] : undefined
    if (!clip || !facts || seen.has(clip)) continue
    seen.add(clip)
    const caption = /\bcaption="([^"]+)"/.exec(props!)?.[1]
    out.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: caption ?? article.title,
      description: `${article.title}. ${article.description}`,
      thumbnailUrl: `${base}/${clip}.jpg`,
      contentUrl: `${base}/${clip}.mp4`,
      uploadDate: facts.uploaded,
      duration: `PT${facts.seconds}S`,
    })
  }
  return out
}
