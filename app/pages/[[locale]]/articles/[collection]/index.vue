<script setup lang="ts">
import { collectionBySlug } from '~/utils/collections'

const route = useRoute()
const { locale, t, localePath } = useLocale()
const slug = route.params.collection as string
const meta = collectionBySlug(locale.value, slug)
if (!meta) {
  throw createError({ statusCode: 404, statusMessage: 'Collection not found', fatal: true })
}

const { data: articles } = await useAsyncData(`collection-${locale.value}-${slug}`, () =>
  queryCollection(locale.value === 'es' ? 'articlesEs' : 'articles')
    .where('collection', '=', slug)
    .select('path', 'title', 'description', 'order')
    .order('order', 'ASC')
    .all(),
)

useHead({ title: `${meta.title} - ${t.value.siteTitle}`, meta: [{ name: 'description', content: meta.description }] })
</script>

<template>
  <main class="page">
    <nav class="breadcrumb" :aria-label="t.breadcrumb">
      <NuxtLink :to="localePath('/')">{{ t.helpCenter }}</NuxtLink>
    </nav>
    <h1 class="page-title">{{ meta!.title }}</h1>
    <p class="page-lead">{{ meta!.description }}</p>
    <p class="count">{{ t.articleCount(articles?.length ?? 0) }}</p>

    <ul v-if="articles && articles.length > 0" class="rows">
      <li v-for="a in articles" :key="a.path">
        <NuxtLink :to="a.path" class="row">
          <span>
            <span class="row-title">{{ a.title }}</span>
            <span class="row-meta">{{ a.description }}</span>
          </span>
          <svg class="row-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </NuxtLink>
      </li>
    </ul>
    <p v-else class="empty">{{ t.comingSoon }}</p>
  </main>
</template>

<style scoped>
.page {
  max-width: 760px;
}
.count {
  margin: 20px 0 28px;
  font-size: 13px;
  color: var(--color-ink-muted);
}
.row {
  padding: 18px 0;
}
.empty {
  color: var(--color-ink-muted);
}
</style>
