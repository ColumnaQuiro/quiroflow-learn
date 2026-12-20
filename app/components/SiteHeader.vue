<script setup lang="ts">
const route = useRoute()
const { locale, t, localePath, switchLocaleHref } = useLocale()
const { show } = useSearchDialog()

// The home page has its own big search box right under the header.
const isHome = computed(() => route.path === '/' || route.path === '/es' || route.path === '/es/')

// ⌘K / Ctrl+K anywhere, and "/" when not already typing somewhere.
function onKey(e: KeyboardEvent) {
  const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName))
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    show()
  } else if (e.key === '/' && !typing) {
    e.preventDefault()
    show()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="header">
    <div class="wrap inner">
      <NuxtLink :to="localePath('/')" class="brand" :aria-label="t.siteTitle">
        <img src="/logo/quiroflow-app-icon.svg" alt="" width="26" height="26" />
        <span class="brand-name">QuiroFlow <span class="brand-suffix">{{ t.brandSuffix }}</span></span>
      </NuxtLink>
      <div class="spacer" />
      <button v-if="!isHome" type="button" class="search-pill" :aria-label="t.searchPlaceholder" @click="show">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span class="search-pill-text">{{ t.searchPlaceholder }}</span>
        <kbd class="search-pill-kbd">⌘K</kbd>
      </button>
      <nav class="lang" :aria-label="t.language">
        <!-- Plain <a>, not NuxtLink: switching locale changes values (meta,
             page, siblings) computed once at page setup from route params
             read at mount time. Vue Router reuses this component instance
             across an SPA transition between the English and Spanish
             variant of the same page, so those never recompute -- only
             things wrapped in computed() (like the header's own t/locale)
             would update, leaving the page a stale mix of both languages.
             A full navigation re-mounts everything fresh; on a static site
             there's no real cost to that. -->
        <a :href="switchLocaleHref('es')" :class="{ active: locale === 'es' }" :aria-current="locale === 'es' ? 'true' : undefined" lang="es">ES</a>
        <span class="sep" aria-hidden="true">·</span>
        <a :href="switchLocaleHref('en')" :class="{ active: locale === 'en' }" :aria-current="locale === 'en' ? 'true' : undefined" lang="en">EN</a>
      </nav>
      <a :href="APP_URL" class="sign-in">{{ t.signIn }}</a>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-line);
}
.inner {
  display: flex;
  align-items: center;
  gap: 20px;
  height: var(--header-height);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-900);
  white-space: nowrap;
}
.brand:hover {
  text-decoration: none;
}
.brand img {
  display: block;
  border-radius: 7px;
}
.brand-suffix {
  font-weight: 400;
  color: var(--color-ink-muted);
}
.spacer {
  flex: 1;
}
.search-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  width: 260px;
  padding: 0 8px 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--color-surface-muted);
  color: var(--color-ink-muted);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
}
.search-pill:hover {
  color: var(--color-ink-900);
}
.search-pill-text {
  flex: 1;
}
.lang {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}
.lang a {
  color: var(--color-ink-muted);
}
.lang a.active {
  color: var(--color-ink-900);
  font-weight: 500;
}
.sep {
  color: var(--color-sep);
}
.sign-in {
  font-size: 14px;
  white-space: nowrap;
}
@media (max-width: 760px) {
  .search-pill {
    width: 36px;
    padding: 0;
    justify-content: center;
  }
  .search-pill-text,
  .search-pill-kbd {
    display: none;
  }
}
@media (max-width: 560px) {
  .inner {
    gap: 14px;
  }
  .sign-in {
    display: none;
  }
}
</style>
