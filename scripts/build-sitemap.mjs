// Emits public/sitemap.xml: the home, topic and article pages in both
// languages, each naming its translation. Built from the Markdown files, like
// corpus.json, so a new article is listed without anyone remembering to.
//
// Addresses end in "/" because that is the form Netlify serves; without it
// every entry would be a redirect. They must match useSearchHead.ts.
import { execFileSync } from 'node:child_process'
import { readdir, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://learn.quiroflow.com'
const DIRS = { en: 'content/articles', es: 'content/es/articles' }

// The day each file last changed. A shallow clone would give every article
// the same day, so there it is left out (as nuxt.config.ts does).
const changed = new Map()
try {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  if (git('rev-parse', '--is-shallow-repository').trim() === 'false') {
    let day = ''
    for (const line of git('log', '--format=@%cs', '--name-only', '--', 'content').split('\n')) {
      if (line.startsWith('@')) day = line.slice(1)
      else if (line && !changed.has(line)) changed.set(line, day)
    }
  }
} catch {
  // No git (a tarball build): no dates.
}

async function slugs(lang) {
  const files = await readdir(join(root, DIRS[lang]), { recursive: true })
  return files.filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '').replaceAll('\\', '/'))
}

const found = { en: await slugs('en'), es: await slugs('es') }

// path without the language -> the languages it exists in
const pages = new Map([['/', new Set(['en', 'es'])]])
for (const lang of ['en', 'es']) {
  for (const slug of found[lang]) {
    for (const path of [`/articles/${slug.split('/')[0]}/`, `/articles/${slug}/`]) {
      if (!pages.has(path)) pages.set(path, new Set())
      pages.get(path).add(lang)
    }
  }
}

const address = (lang, path) => `${SITE}${lang === 'es' ? '/es' : ''}${path}`

const urls = []
for (const [path, langs] of [...pages].sort(([a], [b]) => a.localeCompare(b))) {
  const alternates = [...langs].map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${address(l, path)}"/>`)
  if (langs.has('en')) alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${address('en', path)}"/>`)
  for (const lang of langs) {
    const day = changed.get(`${DIRS[lang]}${path.replace(/^\/articles/, '').replace(/\/$/, '')}.md`)
    urls.push(['  <url>', `    <loc>${address(lang, path)}</loc>`, ...(day ? [`    <lastmod>${day}</lastmod>`] : []), ...alternates, '  </url>'].join('\n'))
  }
}

await writeFile(
  join(root, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)
console.log(`sitemap.xml: ${urls.length} pages`)
