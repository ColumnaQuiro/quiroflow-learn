import { execFileSync } from 'node:child_process'

// When each article last changed, from one `git log` over content/ rather
// than one per file. A shallow clone only knows its newest commit, which
// would stamp every article with the same day, so there the date is left
// out instead of being wrong.
let lastChanged: Map<string, string> | null = null
function lastChangedOf(file: string): string | undefined {
  if (!lastChanged) {
    lastChanged = new Map()
    try {
      const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim()
      if (shallow === 'false') {
        const log = execFileSync('git', ['log', '--format=@%cs', '--name-only', '--', 'content'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
        let day = ''
        for (const line of log.split('\n')) {
          if (line.startsWith('@')) day = line.slice(1)
          else if (line && !lastChanged.has(line)) lastChanged.set(line, day)
        }
      }
    } catch {
      // No git (a tarball build): no dates.
    }
  }
  return lastChanged.get(file)
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  // Force plain static output regardless of host auto-detection (Netlify's
  // build otherwise swaps in its own "netlify" Nitro preset, which expects
  // serverless/edge function artifacts this site has no use for -- it's
  // pure Markdown-to-HTML with no server-side logic anywhere).
  nitro: { preset: 'static' },
  css: ['~/assets/css/main.css'],
  hooks: {
    'content:file:afterParse'(ctx) {
      const { file, content } = ctx as { file: { id: string; body: string }; content: Record<string, unknown> }
      // An id is "<collection>/<path under content/>".
      const path = `content/${file.id.split('/').slice(1).join('/')}`
      const updated = lastChangedOf(path)
      if (updated) content.updated = updated
      // Media blocks (::help-video and the like) are not read, so they do
      // not count towards the reading time.
      const words = String(file.body ?? '')
        .replace(/^::[\s\S]*?^::\s*$/gm, '')
        .split(/\s+/)
        .filter(Boolean).length
      content.minutes = Math.max(1, Math.round(words / 200))
    },
  },
  runtimeConfig: {
    public: {
      // Where ::help-video clips are served from (see HelpVideo.vue): QuiroFlow's
      // own Storage on AWS since 19 Dec 2026. The Supabase project it used to
      // be is frozen and will be deleted.
      helpVideoBase: 'https://api.quiroflow.com/storage/v1/object/public/help-videos',
    },
  },
  app: {
    head: {
      title: 'QuiroFlow Help Center',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400&display=swap',
        },
      ],
      meta: [{ name: 'description', content: 'Step-by-step guides, with video, for everything you do in QuiroFlow.' }],
    },
  },
})
