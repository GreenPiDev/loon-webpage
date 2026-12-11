const tr = {
  meta: {
    title: 'LOON® — Dijital Ajans',
    description: 'LOON; reklam, sosyal medya, prodüksiyon ve web’i tek ekipten sunan dijital ajans.',
  },
  common: {
    skip: 'İçeriğe geç',
    explore: 'Keşfet',
    view: 'İncele',
    brands_one: '{{count}} marka',
    brands_other: '{{count}} marka',
    works_one: '{{count}} iş',
    works_other: '{{count}} iş',
  },
  nav: {
    home: 'Ana Sayfa',
    about: 'Hakkımızda',
    services: 'Hizmetler',
    sectors: 'Sektörler',
    process: 'Süreç',
    contact: 'İletişim',
    menu: 'Menü',
    close: 'Kapat',
    language: 'Dil',
    switchTo: 'English',
  },
  preloader: {
    loading: 'Yükleniyor...',
  },
  hero: {
    title: 'Dijital Ajans',
  },
  showreel: {
    label: 'Showreel',
    caption: ['Strateji', 'Tasarım', 'Prodüksiyon', 'Performans'],
  },
  about: {
    label: 'Hakkımızda',
    text: 'LOON; reklam, sosyal medya, prodüksiyon ve web’i tek ekipten sunan bir dijital ajans. Markaların kendi sesini bulmasına, doğru kitleye doğru anda ulaşmasına ve bunu ölçülebilir sonuçlara dönüştürmesine yardım ediyoruz. Görünür olmak burada başlıyor.',
    more: 'Bizi yakından tanıyın',
    start: 'Proje başlatalım',
  },
  sectors: {
    label: 'Sektörler',
    intro:
      'Her sektörün kendi dili, kendi müşterisi ve kendi reklam kuralları var.',
  },
  services: {
    label: 'Ne yapıyoruz',
    title: 'Altı disiplin, tek ekip, tek marka dili.',
  },
  webWorks: {
    label: 'Web Projeleri',
    intro: 'Markanın kimliğini taşıyan, hızlı ve her ekranda kusursuz çalışan siteler. Yayında olanlardan bir seçki.',
    visit: 'Siteyi aç',
    newTab: '(yeni sekmede açılır)',
  },
  process: {
    label: 'Süreç',
    title: 'Dört adımda, varsayıma yer bırakmadan.',
  },
  numbers: {
    label: 'Rakamlarla LOON',
    text: 'Türkiye’nin dört bir yanındaki markalarla çalışan LOON, performans pazarlaması, sosyal medya, prodüksiyon ve web tasarımını tek çatı altında topluyor.',
  },
  contact: {
    label: 'İletişim',
    title: 'Bir sonraki adımı birlikte atalım.',
    email: 'E-posta',
    phone: 'Telefon',
    address: 'Ofislerimiz',
    hours: 'Çalışma saatleri',
    social: 'Sosyal medya',
  },
  aboutPage: {
    title: 'Hakkımızda',
    statement:
      'LOON, iddialı markalarla birlikte çalışarak onların dijitalde nasıl göründüğünü, nasıl konuştuğunu ve nasıl büyüdüğünü tasarlayan bağımsız bir dijital ajans.',
    services: 'Hizmetler',
    process: 'Süreç',
    sectors: 'Sektörler',
    numbers: 'Rakamlar',
    approachLabel: 'Yaklaşım',
    approach:
      'Tahmin yerine veriyle başlıyoruz. Sektörünüzü, rakiplerinizi ve mevcut durumunuzu anladıktan sonra stratejiyi kuruyor, üretimi aynı ekip içinde yapıyor ve her hafta ölçerek iyileştiriyoruz. Tek ekip olmanın en büyük avantajı: markanız her kanalda aynı sesle konuşur.',
    valuesLabel: 'Neye inanıyoruz',
    values: [
      { title: 'Sade ve net', text: 'İyi fikir anlatılmaya ihtiyaç duymaz. Gereksizi atar, öze odaklanırız.' },
      { title: 'Ölçülebilir', text: 'Her işin bir hedefi, her hedefin bir rakamı var. Raporlarımız şeffaf.' },
      { title: 'Uzun soluklu', text: 'Kampanyadan öte, yıllarca birlikte büyüyeceğimiz ortaklıklar kurarız.' },
    ],
  },
  sectorsPage: {
    title: 'Tüm Sektörler',
    intro: 'Her sektöre kendi dilinde yaklaşıyoruz.',
  },
  sector: {
    label: 'Sektör',
    brands: 'Markalar',
    work: 'Bizimle çalışın',
    next: 'Sonraki sektör',
    brandPage: 'Marka sayfası',
    back: 'Tüm sektörler',
  },
  brand: {
    label: 'Marka',
    sector: 'Sektör',
    works: 'İşler',
    website: 'Web sitesi',
    back: 'Sektöre dön',
  },
  workTypes: {
    reels: 'Reels',
    post: 'Gönderi',
    story: 'Story',
    infographic: 'İnfografik',
    film: 'Film',
    shoot: 'Çekim',
  },
  contactPage: {
    title: 'İletişim',
    intro: 'Yeni bir proje, iş birliği ya da sadece bir merhaba. Size bir iş günü içinde dönüyoruz.',
  },
  notFound: {
    title: 'Sayfa bulunamadı',
    text: 'Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.',
    home: 'Ana sayfaya dön',
  },
}

export default tr

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> }

export type Dict = Widen<typeof tr>
