<script setup lang="ts">
import { collectionsFor } from '~/utils/collections'

const { locale, t, localePath } = useLocale()
const { show } = useSearchDialog()
const collections = collectionsFor(locale.value)

// A hand-picked set rather than derived from view counts -- there's no
// analytics wired up yet, so "start here" just means "most likely to be
// useful first" until real usage data exists to base it on instead.
const START_HERE = [
  ['getting-started', 'welcome-to-quiroflow'],
  ['calendar-appointments', 'booking-an-appointment'],
  ['billing-payments', 'selling-a-package-bono'],
  ['billing-payments', 'adding-a-patients-card'],
  ['calendar-appointments', 'appointment-statuses-explained'],
]

const { data } = await useAsyncData(`home-${locale.value}`, async () => {
  const all = await queryCollection(locale.value === 'es' ? 'articlesEs' : 'articles').select('path', 'title', 'collection').all()
  const byPath = new Map(all.map((a) => [a.path, a]))
  const start = START_HERE.map(([c, a]) => byPath.get(localePath(`/articles/${c}/${a}`))).filter((a) => a !== undefined)
  const counts: Record<string, number> = {}
  for (const a of all) counts[a.collection] = (counts[a.collection] ?? 0) + 1
  return { start, counts }
})

useHead({ title: t.value.siteTitle, meta: [{ name: 'description', content: t.value.heroSubtitle }] })
</script>

<template>
  <main class="home">
    <section class="hero">
      <h1>{{ t.heroTitle }}</h1>
      <p>{{ t.heroSubtitle }}</p>
      <!-- Opens the ⌘K dialog rather than being a field of its own, so there
           is one search with one set of results. -->
      <button type="button" class="hero-search" @click="show">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span class="hero-search-text">{{ t.heroSearchPlaceholder }}</span>
        <kbd>⌘K</kbd>
      </button>
    </section>

    <section class="start">
      <h2 class="section-label">{{ t.startHere }}</h2>
      <ul class="rows">
        <li v-for="a in data?.start" :key="a.path">
          <NuxtLink :to="a.path" class="row">
            <span class="row-title">{{ a.title }}</span>
            <svg class="row-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="topics">
      <h2 class="section-label">{{ t.topics }}</h2>
      <ul class="rows topic-grid">
        <li v-for="c in collections" :key="c.slug">
          <NuxtLink :to="localePath(`/articles/${c.slug}`)" class="row topic">
            <span>
              <span class="row-title">{{ c.title }}</span>
              <span class="row-meta">{{ t.articleCount(data?.counts[c.slug] ?? 0) }} · {{ c.description }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.home {
  padding: 0 0 8px;
}
.hero {
  padding: 96px 0 72px;
  max-width: 720px;
}
.hero h1 {
  margin: 0;
  font-size: 52px;
  line-height: 1.1;
  font-weight: 500;
  letter-spacing: -1.3px;
  color: var(--color-ink-900);
}
.hero p {
  margin: 18px 0 32px;
  font-size: 18px;
  color: var(--color-ink-muted);
}
.hero-search {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 600px;
  height: 56px;
  padding: 0 16px 0 18px;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: var(--color-surface);
  color: var(--color-ink-muted);
  font-size: 16px;
  text-align: left;
  cursor: text;
}
.hero-search:hover {
  border-color: var(--color-line-strong);
}
.hero-search-text {
  flex: 1;
}
.start {
  max-width: 720px;
}
.topics {
  padding-top: 72px;
}
.topic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
  column-gap: 56px;
}
.topic {
  padding: 18px 0;
  height: 100%;
}
@media (max-width: 640px) {
  .hero {
    padding: 56px 0 48px;
  }
  .hero h1 {
    font-size: 36px;
    letter-spacing: -0.8px;
  }
  .hero p {
    font-size: 16px;
  }
  .topics {
    padding-top: 48px;
  }
}
</style>
