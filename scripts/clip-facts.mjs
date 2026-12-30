// Writes app/data/clips.json: when each clip the articles use was uploaded and
// how many seconds it lasts, read from the published files. Search engines
// want both (see app/utils/videoData.ts). Run it after uploading clips:
//
//   npm run clips:facts
import { execFile } from 'node:child_process'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import ffmpeg from 'ffmpeg-static'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://api.quiroflow.com/storage/v1/object/public/help-videos'

const ids = new Set()
for (const f of await readdir(join(root, 'content'), { recursive: true })) {
  if (!f.endsWith('.md')) continue
  const raw = await readFile(join(root, 'content', f), 'utf8')
  for (const m of raw.matchAll(/::help-video\{[^}]*clip="([^"]+)"/g)) ids.add(m[1])
}

// ffmpeg exits non-zero when given no output file; the length is on stderr.
const seconds = (url) =>
  new Promise((resolve) => {
    execFile(ffmpeg, ['-hide_banner', '-i', url], { timeout: 30000 }, (_e, _out, err) => {
      const m = /Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/.exec(err)
      resolve(m ? Math.max(1, Math.round(+m[1] * 3600 + +m[2] * 60 + +m[3])) : null)
    })
  })

const facts = {}
const problems = []
const queue = [...ids]
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      const url = `${BASE}/${id}.mp4`
      const res = await fetch(url, { method: 'HEAD' }).catch(() => null)
      const uploaded = res?.ok && res.headers.get('last-modified')
      const length = uploaded ? await seconds(url) : null
      if (uploaded && length) facts[id] = { uploaded: new Date(uploaded).toISOString(), seconds: length }
      else problems.push(`${id}: ${res?.status ?? 'no answer'}`)
    }
  }),
)

if (problems.length) {
  console.error(`Nothing written. Could not read:\n${problems.sort().join('\n')}`)
  process.exit(1)
}
await mkdir(join(root, 'app/data'), { recursive: true })
await writeFile(join(root, 'app/data/clips.json'), JSON.stringify(Object.fromEntries(Object.entries(facts).sort(([a], [b]) => (a < b ? -1 : 1))), null, 2) + '\n')
console.log(`clips.json: ${Object.keys(facts).length} clips`)
