<script setup lang="ts">
import { collectionBySlug } from '~/utils/collections'

// Searching happens in the ⌘K dialog now. This page stays for links that
// already point at /search?q=…
const route = useRoute()
const { locale, t } = useLocale()
const q = computed(() => (route.query.q as string) ?? '')

const { data: all } = await useAsyncData(`search-all-${locale.value}`, () =>
  queryCollection(locale.value === 'es' ? 'articlesEs' : 'articles').select('path', 'title', 'description', 'collection').all(),
)

function fold(s: string) {
  return s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

const results = computed(() => {
  const words = fold(q.value).split(/\s+/).filter(Boolean)
  if (words.length === 0 || !all.value) return []
  return all.value.filter((a) => {
    const hay = fold(`${a.title} ${a.description}`)
    return words.every((w) => hay.includes(w))
  })
})

useHead({ title: `${t.value.searchResultsFor}: ${q.value} - ${t.value.siteTitle}`, meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <main class="page">
    <h1 class="page-title">{{ t.searchResultsFor }} «{{ q }}»</h1>
    <p class="count">{{ t.articleCount(results.length) }}</p>
    <ul v-if="results.length > 0" class="rows">
      <li v-for="a in results" :key="a.path">
        <NuxtLink :to="a.path" class="row">
          <span>
            <span class="row-title">{{ a.title }}</span>
            <span class="row-meta">{{ collectionBySlug(locale, a.collection)?.title }} · {{ a.description }}</span>
          </span>
        </NuxtLink>
      </li>
    </ul>
    <p v-else class="empty">
      {{ t.searchNothing(q) }} <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.
    </p>
  </main>
</template>

<style scoped>
.page {
  padding-top: 48px;
  max-width: 720px;
}
.count {
  margin: 20px 0 28px;
  font-size: 13px;
  color: var(--color-ink-muted);
}
.empty {
  color: var(--color-ink-muted);
}
.empty a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
