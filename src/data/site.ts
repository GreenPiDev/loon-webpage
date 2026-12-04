import type { L } from '../i18n'

export type SocialId = 'instagram' | 'linkedin'

/**
 * Sitenin tüm iletişim bilgileri burada tanımlanır. Header, Footer, iletişim listesi ve
 * diğer her yer bilgiyi buradan okur; değişiklik yalnızca bu dosyada yapılır.
 * `mailto:` / `tel:` bağlantıları değerlerden otomatik üretilir.
 * TODO(LOON): çalışma saatleri yer tutucudur.
 */
const email = 'loon@loon.com.tr'
const phone = '+90 545 530 52 85'

/**
 * Şehirlerimiz. `address` olan ofis harita bağlantısıyla gösterilir; Antalya'da sabit
 * adres yok, orada `note` gösterilir (yerinde hizmet, randevuyla görüşme).
 */
export type Office = { city: L; address?: L; mapHref?: string; note?: L }

const ankaraAddress = 'Konutkent Mah. Gümüş Cad. No:40, Çankaya/Ankara'

const offices: Office[] = [
  {
    city: { tr: 'Ankara', en: 'Ankara' },
    address: { tr: ankaraAddress, en: `${ankaraAddress}, Türkiye` },
    mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ankaraAddress)}`,
  },
  {
    city: { tr: 'Antalya', en: 'Antalya' },
    note: { tr: 'Antalya genelinde yerinde hizmet, görüşmeler randevuyla.', en: 'On-site across Antalya, meetings by appointment.' },
  },
]

export const site = {
  name: 'LOON',
  email,
  emailHref: `mailto:${email}`,
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, '')}`,
  offices,
  hours: { tr: 'Pazartesi – Cumartesi, 09:00 – 19:00', en: 'Monday – Saturday, 09:00 – 19:00' } as L,
  /** `id` platform ikonunu seçer (components/Icons.tsx → SocialIcon), `handle` ikonun yanında yazar */
  social: [
    { id: 'instagram', label: 'Instagram', handle: 'loonmedya', href: 'https://www.instagram.com/loonmedya/' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Loon Medya', href: 'https://www.linkedin.com/in/loonmedya/' },
  ] satisfies { id: SocialId; label: string; handle: string; href: string }[],
}

/** TODO(LOON): rakamlar yer tutucudur. */
export type Stat = { value: number; decimals?: number; prefix?: string; suffix?: string; label: L; plain?: boolean }

export const stats: Stat[] = [
  { value: 120, suffix: '+', label: { tr: 'Tamamlanan proje', en: 'Projects delivered' } },
  { value: 9, label: { tr: 'Uzmanlaştığımız sektör', en: 'Sectors of expertise' } },
  { value: 4.2, decimals: 1, suffix: 'x', label: { tr: 'Ortalama reklam getirisi', en: 'Average return on ad spend' } },
  { value: 2026, plain: true, label: { tr: 'Kuruluş yılı', en: 'Founded' } },
]
