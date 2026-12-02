import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import tr from './tr'
import en from './en'

export const LANGS = ['tr', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'tr'
const STORAGE_KEY = 'loon-lang'

export const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang)

/** Kök adres için dil: önce kayıtlı tercih, sonra tarayıcı dili. */
export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* depolama erişilemez */
  }
  const nav = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : DEFAULT_LANG
  return isLang(nav) ? nav : 'en'
}

export function rememberLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* depolama erişilemez */
  }
}

i18n.use(initReactI18next).init({
  resources: { tr: { translation: tr }, en: { translation: en } },
  lng: DEFAULT_LANG,
  fallbackLng: DEFAULT_LANG,
  interpolation: { escapeValue: false },
  returnNull: false,
})

/** Çok dilli içerik alanı (veri dosyaları için). */
export type L = Record<Lang, string>

export function useLang() {
  const { t, i18n: inst } = useTranslation()
  const lang = (isLang(inst.language) ? inst.language : DEFAULT_LANG) as Lang
  const l = (value: L) => value[lang]
  /** Dil önekli yol üretir: path('/sectors/emlak') -> '/tr/sectors/emlak' */
  const path = (p = '') => `/${lang}${p}`
  return { t, lang, l, path }
}

export default i18n
