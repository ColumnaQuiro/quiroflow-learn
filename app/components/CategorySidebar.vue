<script setup lang="ts">
import { collectionsFor } from '~/utils/collections'

const route = useRoute()
const { locale, t, localePath } = useLocale()

const { data: allArticles } = await useAsyncData(
  () => `sidebar-articles-${locale.value}`,
  () => queryCollection(locale.value === 'es' ? 'articlesEs' : 'articles').select('path', 'title', 'collection', 'order').order('order', 'ASC').all(),
  { watch: [locale] },
)

const collections = computed(() => collectionsFor(locale.value))

const currentCollection = computed(() => {
  const raw = route.params.collection as string | string[] | undefined
  return Array.isArray(raw) ? raw[0] : raw
})

// On an article, its topic opens to list the articles beside it. On a
// topic's own page the page already lists them, so the topic is only marked.
const onArticle = computed(() => Boolean(route.params.article))

function articlesFor(slug: string) {
  return (allArticles.value ?? []).filter((a) => a.collection === slug)
}
</script>

<template>
  <nav class="sidebar" :aria-label="t.topicsNav">
    <template v-for="c in collections" :key="c.slug">
      <NuxtLink
        :to="localePath(`/articles/${c.slug}`)"
        class="topic"
        :class="{ current: currentCollection === c.slug, marked: currentCollection === c.slug && !onArticle }"
        :aria-current="currentCollection === c.slug && !onArticle ? 'page' : undefined"
      >
        {{ c.title }}
      </NuxtLink>
      <div v-if="onArticle && currentCollection === c.slug" class="articles">
        <NuxtLink
          v-for="a in articlesFor(c.slug)"
          :key="a.path"
          :to="a.path"
          class="article"
          :class="{ current: a.path === route.path }"
          :aria-current="a.path === route.path ? 'page' : undefined"
        >
          {{ a.title }}
        </NuxtLink>
      </div>
    </template>
  </nav>
</template>

<style scoped>
.sidebar {
  flex: none;
  width: 240px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 14px;
  position: sticky;
  top: calc(var(--header-height) + 48px);
  max-height: calc(100vh - var(--header-height) - 64px);
  overflow-y: auto;
  padding-bottom: 24px;
}
.topic {
  padding: 7px 10px;
  border-radius: 8px;
  color: var(--color-ink-500);
}
.topic:hover {
  color: var(--color-ink-900);
  text-decoration: none;
}
.topic.current {
  color: var(--color-ink-900);
  font-weight: 600;
}
.topic.marked {
  background: var(--color-surface-muted);
}
.articles {
  display: flex;
  flex-direction: column;
  margin: 2px 0 8px 10px;
  border-left: 1px solid var(--color-line);
  font-size: 13.5px;
}
.article {
  padding: 5px 12px;
  line-height: 1.4;
  color: var(--color-ink-muted);
}
.article:hover {
  color: var(--color-ink-900);
  text-decoration: none;
}
.article.current {
  margin-left: -1px;
  border-left: 2px solid var(--color-ink-900);
  padding-left: 11px;
  color: var(--color-ink-900);
  font-weight: 500;
}
@media (max-width: 960px) {
  .sidebar {
    display: none;
  }
}
</style>
