import type { L } from '../i18n'

/**
 * Sitenin tüm iletişim bilgileri burada tanımlanır. Header, Footer, iletişim listesi ve
 * diğer her yer bilgiyi buradan okur; değişiklik yalnızca bu dosyada yapılır.
 * `mailto:` / `tel:` bağlantıları değerlerden otomatik üretilir.
 * TODO(LOON): telefon, adres, çalışma saatleri ve sosyal medya linkleri yer tutucudur.
 */
const email = 'loon@loon.com.tr'
const phone = '+90 500 000 00 00'

export const site = {
  name: 'LOON',
  email,
  emailHref: `mailto:${email}`,
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, '')}`,
  address: { tr: 'Örnek Mah. 1. Sokak No:1, Antalya', en: 'Örnek Mah. 1. Sokak No:1, Antalya, Türkiye' } as L,
  mapHref: 'https://maps.google.com/?q=Antalya',
  hours: { tr: 'Pazartesi – Cumartesi, 09:00 – 19:00', en: 'Monday – Saturday, 09:00 – 19:00' } as L,
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'Behance', href: 'https://behance.net/' },
  ],
}

/** TODO(LOON): rakamlar yer tutucudur. */
export type Stat = { value: number; decimals?: number; prefix?: string; suffix?: string; label: L; plain?: boolean }

export const stats: Stat[] = [
  { value: 120, suffix: '+', label: { tr: 'Tamamlanan proje', en: 'Projects delivered' } },
  { value: 9, label: { tr: 'Uzmanlaştığımız sektör', en: 'Sectors of expertise' } },
  { value: 4.2, decimals: 1, suffix: 'x', label: { tr: 'Ortalama reklam getirisi', en: 'Average return on ad spend' } },
  { value: 2019, plain: true, label: { tr: 'Kuruluş yılı', en: 'Founded' } },
]
