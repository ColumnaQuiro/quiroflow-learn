<script setup lang="ts">
import { collectionBySlug } from '~/utils/collections'

interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

const route = useRoute()
const { locale, t, localePath } = useLocale()
const collectionSlug = route.params.collection as string
const meta = collectionBySlug(locale.value, collectionSlug)
if (!meta) {
  throw createError({ statusCode: 404, statusMessage: 'Collection not found', fatal: true })
}

const collectionName = locale.value === 'es' ? 'articlesEs' : 'articles'
const { data: page } = await useAsyncData(`article-${route.path}`, () => queryCollection(collectionName).path(route.path).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
}

// Only fetched for prev/next -- the topic's full list lives in the sidebar.
const { data: siblings } = await useAsyncData(`siblings-${locale.value}-${collectionSlug}`, () =>
  queryCollection(collectionName).where('collection', '=', collectionSlug).select('path', 'title', 'order').order('order', 'ASC').all(),
)
const index = computed(() => (siblings.value ?? []).findIndex((a) => a.path === route.path))
const prev = computed(() => (index.value > 0 ? siblings.value![index.value - 1] : null))
const next = computed(() => (index.value >= 0 && index.value < (siblings.value?.length ?? 0) - 1 ? siblings.value![index.value + 1] : null))

const updated = computed(() => {
  const day = page.value?.updated
  if (!day) return null
  // Noon UTC so no timezone moves it to the day before.
  const date = new Date(`${day}T12:00:00Z`)
  return new Intl.DateTimeFormat(locale.value === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(date)
    .replace('.', '')
})

// «En esta página»: the article's sections, shown only when there is more
// than one to move between.
const toc = computed<TocLink[]>(() => ((page.value?.body as { toc?: { links?: TocLink[] } })?.toc?.links ?? []) as TocLink[])
const activeId = ref<string | null>(null)
let observer: IntersectionObserver | null = null
onMounted(() => {
  const ids = toc.value.map((l) => l.id)
  const headings = ids.map((id) => document.getElementById(id)).filter((h): h is HTMLElement => h !== null)
  if (headings.length === 0) return
  activeId.value = ids[0] ?? null
  observer = new IntersectionObserver(
    (entries) => {
      // The section whose heading most recently crossed into the top part
      // of the screen is the one being read.
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) activeId.value = visible[0].target.id
    },
    { rootMargin: '-80px 0px -65% 0px' },
  )
  headings.forEach((h) => observer!.observe(h))
})
onBeforeUnmount(() => observer?.disconnect())

// «Copiar para IA»: the article as Markdown, to paste into an assistant.
// Media blocks are left out (they are only a clip name), and the article's
// address goes on top so the assistant can cite it.
const copied = ref(false)
async function copyForAi() {
  const p = page.value
  if (!p) return
  const body = String(p.rawbody ?? '')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    .replace(/^::[\s\S]*?^::\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  const text = `# ${p.title}\n\n${p.description}\n\nhttps://learn.quiroflow.com${route.path}\n\n${body}\n`
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    // Clipboard refused (an insecure origin, a denied permission): nothing
    // useful to say beyond leaving the button as it was.
  }
}

// «¿Te ha servido?» is not recorded anywhere yet; a "no" points at the
// address that does reach a person.
const helpful = ref<'yes' | 'no' | null>(null)

const videos = videoObjects(String(page.value.rawbody ?? ''), page.value, useRuntimeConfig().public.helpVideoBase as string)
useHead({
  title: `${page.value.title} - ${t.value.siteTitle}`,
  meta: [{ name: 'description', content: page.value.description }],
  script: videos.length ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(videos) }] : [],
})
</script>

<template>
  <div class="layout">
    <main class="article">
      <nav class="breadcrumb" :aria-label="t.breadcrumb">
        <NuxtLink :to="localePath('/')">{{ t.helpCenter }}</NuxtLink>
        <span aria-hidden="true">›</span>
        <NuxtLink :to="localePath(`/articles/${collectionSlug}`)">{{ meta!.title }}</NuxtLink>
      </nav>
      <h1 class="page-title">{{ page!.title }}</h1>
      <p class="page-lead">{{ page!.description }}</p>
      <div class="meta">
        <span>
          <template v-if="updated">{{ t.updated(updated) }} · </template>{{ t.readingTime(page!.minutes ?? 1) }}
        </span>
        <button type="button" class="copy" @click="copyForAi">
          <svg v-if="!copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></svg>
          <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
          <span aria-live="polite">{{ copied ? t.copied : t.copyForAi }}</span>
        </button>
      </div>

      <article class="prose body">
        <ContentRenderer :value="page!" />
      </article>

      <div class="helpful">
        <template v-if="helpful === null">
          <span class="helpful-q">{{ t.helpful }}</span>
          <button type="button" @click="helpful = 'yes'">{{ t.yes }}</button>
          <span class="sep" aria-hidden="true">|</span>
          <button type="button" @click="helpful = 'no'">{{ t.no }}</button>
        </template>
        <span v-else-if="helpful === 'yes'" class="helpful-q" role="status">{{ t.thanks }}</span>
        <span v-else class="helpful-q" role="status">{{ t.notHelpful }} <a :href="`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(page!.title)}`">{{ SUPPORT_EMAIL }}</a>.</span>
      </div>

      <nav v-if="prev || next" class="prev-next" :aria-label="t.moreArticles">
        <NuxtLink v-if="prev" :to="prev.path" class="pn">
          <span class="pn-label">‹ {{ t.previous }}</span>
          <span class="pn-title">{{ prev.title }}</span>
        </NuxtLink>
        <span v-else />
        <NuxtLink v-if="next" :to="next.path" class="pn pn-next">
          <span class="pn-label">{{ t.next }} ›</span>
          <span class="pn-title">{{ next.title }}</span>
        </NuxtLink>
      </nav>
    </main>

    <aside v-if="toc.length > 1" class="toc" :aria-label="t.onThisPage">
      <p class="toc-title">{{ t.onThisPage }}</p>
      <div class="toc-links">
        <a v-for="l in toc" :key="l.id" :href="`#${l.id}`" :class="{ active: activeId === l.id }" :aria-current="activeId === l.id ? 'location' : undefined">{{ l.text }}</a>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  align-items: flex-start;
  gap: 56px;
}
.article {
  flex: 1;
  min-width: 0;
  max-width: 700px;
}
.meta {
  margin-top: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-line);
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--color-ink-muted);
}
.copy {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 4px;
  border: 0;
  background: none;
  font-size: 13px;
  color: var(--color-ink-900);
  cursor: pointer;
}
.copy:hover span {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.body {
  margin-top: 28px;
}
.helpful {
  margin-top: 64px;
  padding: 12px 0;
  border-top: 1px solid var(--color-line);
  border-bottom: 1px solid var(--color-line);
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 62px;
  font-size: 14px;
  color: var(--color-ink-muted);
}
.helpful-q {
  flex: 1;
}
.helpful-q a {
  color: var(--color-ink-900);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.helpful button {
  border: 0;
  background: none;
  color: var(--color-ink-900);
  cursor: pointer;
  padding: 8px;
}
.helpful button:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.sep {
  color: var(--color-sep);
}
.prev-next {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: space-between;
}
.pn {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 48%;
}
.pn:hover {
  text-decoration: none;
}
.pn:hover .pn-title {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.pn-next {
  text-align: right;
  margin-left: auto;
}
.pn-label {
  font-size: 13px;
  color: var(--color-ink-muted);
}
.pn-title {
  font-weight: 500;
  color: var(--color-ink-900);
}
.toc {
  flex: 0 0 200px;
  position: sticky;
  top: calc(var(--header-height) + 48px);
  max-height: calc(100vh - var(--header-height) - 64px);
  overflow-y: auto;
  font-size: 13px;
}
.toc-title {
  margin: 0 0 10px;
  color: var(--color-ink-muted);
}
.toc-links {
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--color-line);
}
.toc-links a {
  padding: 5px 12px;
  line-height: 1.4;
  color: var(--color-ink-muted);
}
.toc-links a:hover {
  color: var(--color-ink-900);
  text-decoration: none;
}
.toc-links a.active {
  margin-left: -1px;
  padding-left: 11px;
  border-left: 2px solid var(--color-ink-900);
  color: var(--color-ink-900);
  font-weight: 500;
}
@media (max-width: 1200px) {
  .toc {
    display: none;
  }
}
@media (max-width: 560px) {
  .pn {
    max-width: 100%;
  }
  .pn-next {
    text-align: left;
    margin-left: 0;
  }
}
</style>
