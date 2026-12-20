<script setup lang="ts">
import { collectionBySlug } from '~/utils/collections'

interface Entry {
  path: string
  title: string
  description: string
  collection: string
}

const router = useRouter()
const route = useRoute()
const { locale, t } = useLocale()
const { open, hide } = useSearchDialog()

const q = ref('')
const active = ref(0)
const input = ref<HTMLInputElement | null>(null)
const list = ref<HTMLElement | null>(null)

// Loaded the first time the dialog opens, not with every page: the query
// runs in the browser against the site's content database.
const entries = ref<Record<string, Entry[]>>({})
async function load() {
  const lang = locale.value
  if (entries.value[lang]) return
  const rows = await queryCollection(lang === 'es' ? 'articlesEs' : 'articles').select('path', 'title', 'description', 'collection', 'order').order('order', 'ASC').all()
  entries.value = { ...entries.value, [lang]: rows as Entry[] }
}

// «bono» finds «Bonos», «facturacion» finds «Facturación».
function fold(s: string) {
  return s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

const all = computed(() => entries.value[locale.value] ?? [])
const results = computed(() => {
  const words = fold(q.value).split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  const scored: { e: Entry; score: number }[] = []
  for (const e of all.value) {
    const title = fold(e.title)
    const rest = fold(`${e.description} ${collectionBySlug(locale.value, e.collection)?.title ?? ''}`)
    if (!words.every((w) => title.includes(w) || rest.includes(w))) continue
    const inTitle = words.filter((w) => title.includes(w)).length
    scored.push({ e, score: inTitle * 10 + (title.startsWith(words[0]!) ? 5 : 0) })
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.e)
})

watch(results, () => (active.value = 0))

watch(open, async (isOpen) => {
  if (!isOpen) return
  q.value = ''
  await nextTick()
  input.value?.focus()
  load()
})

// Leaving the page (a result, the back button) closes it.
watch(() => route.fullPath, () => hide())

function go(e: Entry | undefined) {
  if (!e) return
  hide()
  router.push(e.path)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault()
    hide()
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    active.value = Math.min(active.value + 1, results.value.length - 1)
    scrollActive()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    active.value = Math.max(active.value - 1, 0)
    scrollActive()
  } else if (e.key === 'Enter') {
    e.preventDefault()
    go(results.value[active.value])
  }
}

function scrollActive() {
  nextTick(() => list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }))
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="backdrop" @mousedown.self="hide">
      <div class="dialog" role="dialog" aria-modal="true" :aria-label="t.searchPlaceholder" @keydown="onKeydown">
        <label class="field">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span class="visually-hidden">{{ t.searchPlaceholder }}</span>
          <input
            ref="input"
            v-model="q"
            type="search"
            :placeholder="all.length ? t.searchAcross(all.length) : t.searchPlaceholder"
            role="combobox"
            aria-autocomplete="list"
            aria-controls="search-results"
            :aria-expanded="results.length > 0"
            :aria-activedescendant="results.length ? `search-result-${active}` : undefined"
            autocomplete="off"
            spellcheck="false"
          />
          <button type="button" class="esc" :aria-label="t.close" @click="hide"><kbd>esc</kbd></button>
        </label>

        <div ref="list" class="results">
          <p v-if="q.trim() && results.length" class="count">{{ t.articleCount(results.length) }}</p>
          <ul v-if="results.length" id="search-results" role="listbox" class="result-list">
            <li
              v-for="(r, i) in results"
              :id="`search-result-${i}`"
              :key="r.path"
              role="option"
              :aria-selected="i === active"
              class="result"
              :class="{ active: i === active }"
              @mousemove="active = i"
              @click="go(r)"
            >
              <span class="result-title">{{ r.title }}</span>
              <span class="result-meta">{{ collectionBySlug(locale, r.collection)?.title }} · {{ r.description }}</span>
            </li>
          </ul>
          <p v-else-if="q.trim() && all.length" class="nothing">
            {{ t.searchNothing(q.trim()) }} <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.
          </p>
        </div>

        <div class="hints" aria-hidden="true">
          <span>{{ t.searchHintMove }}</span><span>{{ t.searchHintOpen }}</span><span>{{ t.searchHintClose }}</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(21, 23, 30, 0.28);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 112px 16px 16px;
}
.dialog {
  width: 640px;
  max-width: 100%;
  max-height: calc(100vh - 160px);
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(21, 23, 30, 0.18);
}
.field {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 60px;
  padding: 0 14px 0 20px;
  border-bottom: 1px solid var(--color-line);
  color: var(--color-ink-900);
  flex: none;
}
.field input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  font: inherit;
  font-size: 17px;
  color: var(--color-ink-900);
  background: transparent;
}
.field input::-webkit-search-cancel-button {
  display: none;
}
.esc {
  border: 0;
  background: none;
  padding: 4px;
  cursor: pointer;
}
.results {
  padding: 8px;
  overflow-y: auto;
  min-height: 120px;
}
.count {
  margin: 8px 12px 6px;
  font-size: 13px;
  color: var(--color-ink-muted);
}
.result-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.result {
  display: block;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
}
.result.active {
  background: var(--color-surface-muted);
}
.result-title {
  display: block;
  font-weight: 500;
  color: var(--color-ink-900);
}
.result-meta {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  color: var(--color-ink-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.nothing {
  margin: 24px 12px;
  font-size: 14px;
  color: var(--color-ink-muted);
}
.nothing a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.hints {
  display: flex;
  gap: 20px;
  padding: 12px 20px;
  border-top: 1px solid var(--color-line-divider);
  font-size: 12px;
  color: var(--color-ink-muted);
  flex: none;
}
@media (max-width: 640px) {
  .backdrop {
    padding-top: 16px;
  }
  .hints {
    display: none;
  }
}
</style>
