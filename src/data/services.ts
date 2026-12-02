import type { L } from '../i18n'

export type Service = { id: string; title: L; text: L; tags: L[] }

export const services: Service[] = [
  {
    id: 'performance',
    title: { tr: 'Performans Pazarlaması', en: 'Performance Marketing' },
    text: {
      tr: 'Google ve Meta reklamlarını ölçülebilir hedeflerle yönetiyor, harcanan her liranın karşılığını raporluyoruz.',
      en: 'We run Google and Meta ads against measurable goals and report the return on every lira spent.',
    },
    tags: [
      { tr: 'Google Ads', en: 'Google Ads' },
      { tr: 'Meta Ads', en: 'Meta Ads' },
      { tr: 'Raporlama', en: 'Reporting' },
    ],
  },
  {
    id: 'social',
    title: { tr: 'Sosyal Medya Yönetimi', en: 'Social Media Management' },
    text: {
      tr: 'İçerik takviminden tasarıma, çekimden topluluk yönetimine kadar uçtan uca operasyon.',
      en: 'End-to-end operations, from content calendar and design to shoots and community management.',
    },
    tags: [
      { tr: 'İçerik takvimi', en: 'Content calendar' },
      { tr: 'Topluluk', en: 'Community' },
      { tr: 'Tasarım', en: 'Design' },
    ],
  },
  {
    id: 'production',
    title: { tr: 'Prodüksiyon & Çekim', en: 'Production & Shoots' },
    text: {
      tr: 'Ürün, mekân ve reklam filmi çekimleri. Drone, stüdyo ve kurgu dahil.',
      en: 'Product, venue and commercial shoots, including drone, studio and editing.',
    },
    tags: [
      { tr: 'Reklam filmi', en: 'Commercials' },
      { tr: 'Drone', en: 'Drone' },
      { tr: 'Kurgu', en: 'Editing' },
    ],
  },
  {
    id: 'brand',
    title: { tr: 'Marka Kimliği', en: 'Brand Identity' },
    text: {
      tr: 'Logo, renk, tipografi ve marka rehberiyle tutarlı, akılda kalan bir kimlik.',
      en: 'A consistent, memorable identity: logo, colour, typography and brand guidelines.',
    },
    tags: [
      { tr: 'Logo', en: 'Logo' },
      { tr: 'Tipografi', en: 'Typography' },
      { tr: 'Rehber', en: 'Guidelines' },
    ],
  },
  {
    id: 'web',
    title: { tr: 'Web & E-Ticaret', en: 'Web & E-Commerce' },
    text: {
      tr: 'Mobil öncelikli, hızlı ve dönüşüm odaklı web siteleri ve e-ticaret altyapıları.',
      en: 'Mobile-first, fast, conversion-focused websites and e-commerce platforms.',
    },
    tags: [
      { tr: 'UI/UX', en: 'UI/UX' },
      { tr: 'Geliştirme', en: 'Development' },
      { tr: 'E-ticaret', en: 'E-commerce' },
    ],
  },
  {
    id: 'seo',
    title: { tr: 'SEO & Analitik', en: 'SEO & Analytics' },
    text: {
      tr: 'Teknik SEO, yerel arama görünürlüğü ve kararları kolaylaştıran veri panoları.',
      en: 'Technical SEO, local search visibility and dashboards that make decisions easier.',
    },
    tags: [
      { tr: 'Teknik SEO', en: 'Technical SEO' },
      { tr: 'Yerel arama', en: 'Local search' },
      { tr: 'Panolar', en: 'Dashboards' },
    ],
  },
]

export type Step = { title: L; text: L }

export const steps: Step[] = [
  {
    title: { tr: 'Keşif & Analiz', en: 'Discovery & Analysis' },
    text: {
      tr: 'Sektörünüzü, rakiplerinizi ve mevcut verinizi inceliyor, işe sağlam bir zeminde başlıyoruz.',
      en: 'We study your sector, competitors and existing data, so we start on solid ground.',
    },
  },
  {
    title: { tr: 'Strateji', en: 'Strategy' },
    text: {
      tr: 'Hedef kitle, mesaj, kanal ve bütçe dağılımını içeren net bir yol haritası çiziyoruz.',
      en: 'We draw a clear roadmap covering audience, message, channels and budget split.',
    },
  },
  {
    title: { tr: 'Üretim', en: 'Production' },
    text: {
      tr: 'Tasarım, metin, çekim ve reklam kurgusu. Tek ekip, tek marka dili.',
      en: 'Design, copy, shoots and ad setup. One team, one brand voice.',
    },
  },
  {
    title: { tr: 'Ölçüm & Optimizasyon', en: 'Measure & Optimise' },
    text: {
      tr: 'Haftalık raporlar, A/B testleri ve her hafta biraz daha iyiye giden işler.',
      en: 'Weekly reports, A/B tests and work that gets a little better every week.',
    },
  },
]
