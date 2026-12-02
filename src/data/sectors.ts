import type { L } from '../i18n'

export type WorkType = 'reels' | 'post' | 'story' | 'infographic' | 'film' | 'shoot'
export type Work = { type: WorkType; title: L }
export type Brand = { slug: string; name: string; intro: L; website?: string; works: Work[] }
export type Sector = {
  slug: string
  name: L
  short: L
  intro: L
  question: L
  answer: L
  /** Görsel yer tutucuların renk tonu (0-360) */
  hue: number
  /** Ana sayfada tam genişlik öne çıkar */
  featured?: boolean
  brands: Brand[]
}

/**
 * TODO(LOON): Markalar ve işler yer tutucudur. Gerçek portfolyo gelince
 * `placeholderBrands` yerine her sektöre gerçek `brands` dizisi yazılır.
 */
function placeholderBrands(sector: string, label: L): Brand[] {
  const works: Work[] = [
    { type: 'reels', title: { tr: `${label.tr} için tanıtım Reels serisi`, en: `Promo Reels series for ${label.en}` } },
    { type: 'post', title: { tr: 'Instagram gönderi tasarımları', en: 'Instagram post designs' } },
    { type: 'shoot', title: { tr: 'Mekân ve ürün çekimi', en: 'Venue and product shoot' } },
  ]
  return [1, 2].map((n) => ({
    slug: `${sector}-marka-0${n}`,
    name: `${label.tr} Marka 0${n}`,
    intro: {
      tr: 'Marka tanıtım metni buraya gelecek. Birlikte yürüttüğümüz işin kısa özeti.',
      en: 'Brand introduction goes here. A short summary of the work we did together.',
    },
    works,
  }))
}

type SectorSeed = Omit<Sector, 'brands'>

const seeds: SectorSeed[] = [
  {
    slug: 'emlak',
    featured: true,
    name: { tr: 'Emlak', en: 'Real Estate' },
    short: { tr: 'Konut ve yatırım projeleri', en: 'Residential and investment projects' },
    intro: {
      tr: 'Emlakta güven, görüntüden önce gelir. Projeleri, ofisleri ve danışmanları güven veren bir dille anlatıyoruz.',
      en: 'In real estate, trust comes before the visuals. We present projects, offices and agents in a voice that builds confidence.',
    },
    question: { tr: 'Emlak ofisleri sosyal medyada neyi anlatmalı?', en: 'What should real estate offices talk about on social media?' },
    answer: {
      tr: 'Sadece ilan değil; bölge rehberleri, süreç bilgilendirmeleri ve danışmanın kişisel markası. Yatırımcı ile oturum arayanı ayrı dillerle karşılamak dönüşümü belirgin şekilde artırır.',
      en: 'Not just listings: neighbourhood guides, process explainers and the agent’s personal brand. Speaking separately to investors and home seekers clearly lifts conversion.',
    },
    hue: 205,
  },
  {
    slug: 'dental',
    featured: true,
    name: { tr: 'Dental', en: 'Dental' },
    short: { tr: 'Ağız ve diş sağlığı klinikleri', en: 'Oral and dental health clinics' },
    intro: {
      tr: 'Yurt içi ve yurt dışından hasta kazanmak isteyen klinikler için güven odaklı içerik ve reklam.',
      en: 'Trust-focused content and ads for clinics winning patients at home and abroad.',
    },
    question: { tr: 'Yurt dışından gelen hastaya nasıl ulaşılır?', en: 'How do you reach patients from abroad?' },
    answer: {
      tr: 'Çok dilli hasta röportajları, altyazılı süreç videoları ve hedef ülkeye özel kampanyalar. Hasta, kararını başka bir hastanın gerçek hikâyesiyle verir.',
      en: 'Multilingual patient interviews, subtitled process videos and country-specific campaigns. Patients decide through another patient’s real story.',
    },
    hue: 190,
  },
  {
    slug: 'pub-restoran',
    featured: true,
    name: { tr: 'Pub & Restoran', en: 'Pub & Restaurant' },
    short: { tr: 'Gece hayatı ve yeme içme', en: 'Nightlife, food and drink' },
    intro: {
      tr: 'Masaya oturmadan önce atmosferi hissettiren çekimler ve kampanyalar.',
      en: 'Shoots and campaigns that let guests feel the atmosphere before they sit down.',
    },
    question: { tr: 'Bir mekânın atmosferi ekrana nasıl taşınır?', en: 'How do you bring a venue’s atmosphere to the screen?' },
    answer: {
      tr: 'Işık, ses ve ritim. Kısa, enerjik videolar ve gerçek misafir anları mekânı bir davete dönüştürür.',
      en: 'Light, sound and rhythm. Short, energetic videos and real guest moments turn a venue into an invitation.',
    },
    hue: 20,
  },
  {
    slug: 'kafe-pastane',
    name: { tr: 'Kafe & Pastane', en: 'Café & Patisserie' },
    short: { tr: 'Lezzet, sunum ve mekân deneyimi', en: 'Taste, presentation and space' },
    intro: {
      tr: 'Ürünü iştah açan, mekânı tekrar gelinmek istenen bir yere dönüştüren içerik.',
      en: 'Content that makes the product irresistible and the place worth coming back to.',
    },
    question: { tr: 'Bir pastayı ekranda nasıl tattırırsınız?', en: 'How do you make a cake tasteable on screen?' },
    answer: {
      tr: 'Doku, yakın plan ve doğal ışık. Hazırlık anlarını göstermek emeği ve tazeliği görünür kılar.',
      en: 'Texture, close-ups and natural light. Showing preparation makes care and freshness visible.',
    },
    hue: 35,
  },
  {
    slug: 'egitim-ve-kurumlar',
    name: { tr: 'Eğitim & Kurumlar', en: 'Education & Institutions' },
    short: { tr: 'Eğitim kurumlarına dijital çözümler', en: 'Digital solutions for institutions' },
    intro: {
      tr: 'Velilere ve öğrencilere güven veren, kurum kültürünü yansıtan iletişim.',
      en: 'Communication that reassures parents and students and reflects institutional culture.',
    },
    question: { tr: 'Bir okul kendini nasıl anlatmalı?', en: 'How should a school tell its story?' },
    answer: {
      tr: 'Broşür diliyle değil, sınıftaki gerçek anlarla. Öğretmen ve öğrenci hikâyeleri en güçlü kanıttır.',
      en: 'Not with brochure language but with real classroom moments. Teacher and student stories are the strongest proof.',
    },
    hue: 225,
  },
  {
    slug: 'tarim',
    name: { tr: 'Tarım', en: 'Agriculture' },
    short: { tr: 'Tarım teknolojileri ve sulama', en: 'Agritech and irrigation' },
    intro: {
      tr: 'Teknik ürünleri, sahadaki gerçek sonuçlarla anlaşılır kılıyoruz.',
      en: 'We make technical products clear through real results in the field.',
    },
    question: { tr: 'Teknik bir ürün çiftçiye nasıl anlatılır?', en: 'How do you explain a technical product to farmers?' },
    answer: {
      tr: 'Sahada, sade bir dille ve öncesi-sonrası karşılaştırmalarla. Drone çekimleri ölçeği tek karede gösterir.',
      en: 'In the field, in plain words, with before-and-after comparisons. Drone footage shows the scale in a single frame.',
    },
    hue: 140,
  },
  {
    slug: 'mobilya-tasarim',
    featured: true,
    name: { tr: 'Mobilya & Tasarım', en: 'Furniture & Design' },
    short: { tr: 'Özel üretim mobilya ve iç mekân', en: 'Bespoke furniture and interiors' },
    intro: {
      tr: 'İşçiliği ve tamamlanan projeleri bir portfolyo gibi sunan görsel anlatım.',
      en: 'Visual storytelling that presents craftsmanship and finished projects like a portfolio.',
    },
    question: { tr: 'Atölyedeki emek nasıl görünür kılınır?', en: 'How do you make workshop craft visible?' },
    answer: {
      tr: 'Ham maddeden bitmiş mekâna uzanan seriler. Süreci göstermek fiyatı değil değeri konuşturur.',
      en: 'Series that run from raw material to finished space. Showing the process makes people talk about value, not price.',
    },
    hue: 28,
  },
  {
    slug: 'guzellik-kisisel-bakim',
    name: { tr: 'Güzellik & Bakım', en: 'Beauty & Care' },
    short: { tr: 'Güzellik merkezleri ve bakım markaları', en: 'Beauty centres and care brands' },
    intro: {
      tr: 'Estetik, güven ve sonuç odaklı içeriklerle randevuya dönüşen bir vitrin.',
      en: 'A showcase built on aesthetics, trust and results that turns into bookings.',
    },
    question: { tr: 'Güzellikte güven nasıl kurulur?', en: 'How is trust built in beauty?' },
    answer: {
      tr: 'Uzman yüzü, şeffaf süreç ve gerçek müşteri sonuçları. Abartısız bir estetik dil kaliteyi anlatır.',
      en: 'An expert’s face, a transparent process and real client results. An understated aesthetic speaks quality.',
    },
    hue: 330,
  },
  {
    slug: 'otomotiv',
    name: { tr: 'Otomotiv', en: 'Automotive' },
    short: { tr: 'Araç içi tasarım ve döşeme', en: 'Car interiors and upholstery' },
    intro: {
      tr: 'Detayın, dokunun ve ustalığın öne çıktığı dinamik çekimler.',
      en: 'Dynamic shoots where detail, texture and craftsmanship take the lead.',
    },
    question: { tr: 'Bir detay nasıl hikâyeye dönüşür?', en: 'How does a detail become a story?' },
    answer: {
      tr: 'Makro çekimler, dönüşüm videoları ve ustanın elleri. İzleyici sonucu değil yolculuğu hatırlar.',
      en: 'Macro shots, transformation videos and the craftsman’s hands. Viewers remember the journey, not just the result.',
    },
    hue: 0,
  },
]

export const sectors: Sector[] = seeds.map((s) => ({ ...s, brands: placeholderBrands(s.slug, s.name) }))

export const sectorWorkCount = (s: Sector) => s.brands.reduce((n, b) => n + b.works.length, 0)

export const findSector = (slug?: string) => sectors.find((s) => s.slug === slug)

export function findBrand(slug?: string) {
  for (const sector of sectors) {
    const brand = sector.brands.find((b) => b.slug === slug)
    if (brand) return { brand, sector }
  }
  return undefined
}

export const featuredSectors = sectors.filter((s) => s.featured)

export const nextSector = (s: Sector) => sectors[(sectors.indexOf(s) + 1) % sectors.length]
