// What search engines need on every page: its language, its one address and
// where its translation is. Called once, in app.vue.
//
// Addresses end in "/" because that is the form Netlify serves. They must
// match the ones in scripts/build-sitemap.mjs.
export const LEARN_URL = 'https://learn.quiroflow.com'

export function learnUrl(path: string): string {
  return `${LEARN_URL}${path.replace(/\/+$/, '')}/`
}

export function useSearchHead() {
  const route = useRoute()
  const { locale, switchLocaleHref } = useLocale()

  useHead({
    htmlAttrs: { lang: locale },
    link: computed(() => [
      { rel: 'canonical', href: learnUrl(route.path) },
      { rel: 'alternate', hreflang: 'en', href: learnUrl(switchLocaleHref('en')) },
      { rel: 'alternate', hreflang: 'es', href: learnUrl(switchLocaleHref('es')) },
      { rel: 'alternate', hreflang: 'x-default', href: learnUrl(switchLocaleHref('en')) },
    ]),
  })
}
