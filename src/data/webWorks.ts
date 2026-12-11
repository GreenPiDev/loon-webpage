import type { L } from '../i18n'

/** Yayındaki web projeleri. `image`: ana sayfanın 1440×900 ekran görüntüsü (960×600 webp). */
export type WebWork = { name: string; url: string; image: string; sector: L }

export const webWorks: WebWork[] = [
  {
    name: 'Çapa LPS',
    url: 'https://capalps.com/',
    image: '/media/web/capalps.webp',
    sector: { tr: 'Yıldırımdan korunma sistemleri', en: 'Lightning protection systems' },
  },
  {
    name: 'ERGU Enerji',
    url: 'https://ergu.greenpiworks.com/',
    image: '/media/web/ergu.webp',
    sector: { tr: 'Enerji çözümleri', en: 'Energy solutions' },
  },
  {
    name: 'Alpkar Enerji',
    url: 'https://alpkar.greenpiworks.com/',
    image: '/media/web/alpkar.webp',
    sector: { tr: 'Enerji & elektrik', en: 'Energy & electrical' },
  },
  {
    name: 'Adanex',
    url: 'https://adanex.greenpiworks.com/',
    image: '/media/web/adanex.webp',
    sector: { tr: 'ATEX / exproof ürünler', en: 'ATEX / explosion-proof products' },
  },
  {
    name: 'Green Pi Enerji',
    url: 'https://www.greenpi.com.tr/',
    image: '/media/web/greenpi.webp',
    sector: { tr: 'Enerji çözümleri', en: 'Energy solutions' },
  },
]

/** Görünen alan adı: https://www. ve sondaki / atılır */
export const domainOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
