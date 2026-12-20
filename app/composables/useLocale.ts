import type { Locale } from '~/utils/collections'

const UI_STRINGS = {
  en: {
    siteTitle: 'QuiroFlow Help Center',
    brandSuffix: 'Help',
    searchPlaceholder: 'Search the help',
    heroTitle: 'How can we help?',
    heroSubtitle: 'Step-by-step guides, with video, for everything you do in QuiroFlow.',
    heroSearchPlaceholder: 'Search: booking, bono, VeriFactu…',
    startHere: 'Start here',
    topics: 'Topics',
    articleCount: (n: number) => (n === 1 ? '1 article' : `${n} articles`),
    helpCenter: 'Help Center',
    comingSoon: 'Articles for this topic are coming soon.',
    searchResultsFor: 'Search results for',
    searchAcross: (n: number) => `Search ${n} articles…`,
    searchNothing: (q: string) => `Nothing for “${q}”. Try another word, or write to us at`,
    searchHintMove: '↑ ↓ to move',
    searchHintOpen: '↵ to open',
    searchHintClose: 'esc to close',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    updated: (date: string) => `Updated ${date}`,
    readingTime: (n: number) => `${n} min read`,
    copyForAi: 'Copy for AI',
    copied: 'Copied',
    onThisPage: 'On this page',
    helpful: 'Was this article helpful?',
    yes: 'Yes',
    no: 'No',
    thanks: 'Thanks for telling us.',
    notHelpful: 'Sorry about that. Tell us what was missing at',
    stillStuck: 'Still need help? Write to us at',
    developers: 'For developers',
    signIn: 'Sign in to QuiroFlow',
    language: 'Language',
    topicsNav: 'Topics',
    breadcrumb: 'Breadcrumb',
    moreArticles: 'More articles',
  },
  es: {
    siteTitle: 'Centro de ayuda de QuiroFlow',
    brandSuffix: 'Ayuda',
    searchPlaceholder: 'Buscar en la ayuda',
    heroTitle: '¿En qué podemos ayudarte?',
    heroSubtitle: 'Guías paso a paso, con vídeo, de todo lo que haces en QuiroFlow.',
    heroSearchPlaceholder: 'Busca: reservar, bono, VeriFactu…',
    startHere: 'Para empezar',
    topics: 'Temas',
    articleCount: (n: number) => (n === 1 ? '1 artículo' : `${n} artículos`),
    helpCenter: 'Centro de ayuda',
    comingSoon: 'Los artículos de este tema estarán disponibles pronto.',
    searchResultsFor: 'Resultados para',
    searchAcross: (n: number) => `Busca en ${n} artículos…`,
    searchNothing: (q: string) => `Nada con «${q}». Prueba con otra palabra o escríbenos a`,
    searchHintMove: '↑ ↓ para moverte',
    searchHintOpen: '↵ para abrir',
    searchHintClose: 'esc para cerrar',
    close: 'Cerrar',
    previous: 'Anterior',
    next: 'Siguiente',
    updated: (date: string) => `Actualizado el ${date}`,
    readingTime: (n: number) => `${n} min de lectura`,
    copyForAi: 'Copiar para IA',
    copied: 'Copiado',
    onThisPage: 'En esta página',
    helpful: '¿Te ha servido este artículo?',
    yes: 'Sí',
    no: 'No',
    thanks: 'Gracias por decírnoslo.',
    notHelpful: 'Vaya. Cuéntanos qué faltaba en',
    stillStuck: '¿Sigues con dudas? Escríbenos a',
    developers: 'Para desarrolladores',
    signIn: 'Entrar en QuiroFlow',
    language: 'Idioma',
    topicsNav: 'Temas',
    breadcrumb: 'Ruta',
    moreArticles: 'Más artículos',
  },
} as const

export const SUPPORT_EMAIL = 'hola@quiroflow.com'
export const APP_URL = 'https://app.quiroflow.com'
export const SITE_URL = 'https://quiroflow.com'
export const DEVELOPERS_URL = 'https://developers.quiroflow.com'

// One optional catch-all segment ([[locale]]) handles both /articles/... and
// /es/articles/... with a single set of page files. Rejecting anything other
// than 'es' in that segment (a stray /fr/...) happens once, in
// middleware/locale.global.ts -- not here, since this runs in every
// component that needs the current locale (including the header, mounted
// outside the page that owns the route error).
//
// locale/t are computed, not plain values: SiteHeader lives in app.vue,
// outside <NuxtPage>, so it never remounts between navigations -- a plain
// `const locale = ...` here would freeze it at whatever locale was active on
// first mount. Script-side code needs `.value`; templates auto-unwrap top-
// level refs, so `{{ t.siteTitle }}` and `:class="{ active: locale === 'en' }"`
// work unchanged.
export function useLocale() {
  const route = useRoute()

  const locale = computed<Locale>(() => {
    const raw = route.params.locale as string | string[] | undefined
    const seg = Array.isArray(raw) ? raw[0] : raw
    return seg === 'es' ? 'es' : 'en'
  })

  const t = computed(() => UI_STRINGS[locale.value])

  function localePath(path: string): string {
    return locale.value === 'es' ? `/es${path}` : path
  }

  function switchLocaleHref(target: Locale): string {
    const path = route.path
    if (target === 'es') return path.startsWith('/es') ? path : `/es${path === '/' ? '' : path}`
    return path.startsWith('/es') ? path.slice(3) || '/' : path
  }

  return { locale, t, localePath, switchLocaleHref }
}

// The ⌘K dialog is opened from the header, the home page's search box and
// the keyboard, and lives once in app.vue.
export function useSearchDialog() {
  const open = useState('search-dialog-open', () => false)
  return { open, show: () => (open.value = true), hide: () => (open.value = false) }
}
