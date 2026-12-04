import i18n, { DEFAULT_LANG, isLang } from '../i18n'
import { findBrand, findSector } from '../data/sectors'

/** Ana sayfadaki bölümler: hash'li hedefte sayfa yerine bölümün adı yazar. */
const SECTION_LABELS: Record<string, string> = {
  services: 'nav.services',
  sectors: 'nav.sectors',
  process: 'nav.process',
  contact: 'nav.contact',
}

/**
 * Perdede gösterilecek hedef sayfa adı. Hedef yolun dil önekine göre çevrilir
 * (dil değiştirirken de doğru dilde görünür).
 */
export function pageLabel(to: string): string {
  const [path, hash] = to.split('#')
  const [, rawLang, section, slug] = path.split('?')[0].split('/')
  const lang = isLang(rawLang) ? rawLang : DEFAULT_LANG
  const t = i18n.getFixedT(lang)

  if (hash && SECTION_LABELS[hash]) return t(SECTION_LABELS[hash])

  switch (section) {
    case undefined:
    case '':
      // Ana sayfada yazı yok: perdede yalnızca logo görünür
      return ''
    case 'about':
      return t('nav.about')
    case 'contact':
      return t('nav.contact')
    case 'sectors':
      return slug ? (findSector(slug)?.name[lang] ?? t('nav.sectors')) : t('nav.sectors')
    case 'brands':
      return findBrand(slug)?.brand.name ?? t('notFound.title')
    default:
      return t('notFound.title')
  }
}
