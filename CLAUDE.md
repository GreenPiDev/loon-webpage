# LOON Dijital Ajans — Web Sitesi (v2)

## Proje
- LOON: dijital ajans. Hedef: premium, Awwwards seviyesinde, sakin ve özgüvenli bir site.
- **Stil referansı:** https://wearedaima.framer.website/ (Daima, Framer şablonu). Görsel dil, ızgara, tipografi ve hareket bu referansa göre kurulur. Daima'nın görselleri, videoları ve metinleri kullanılmaz.
- **İçerik yapısı referansı:** https://zoidijital.com/ (hizmetler, sektörler, süreç, rakamlar, iletişim). Yalnızca yapı alınır. Metinler kendi cümlelerimizle yazılır. Zoi'nin markaları, işleri ve iletişim bilgileri kullanılmaz; bunlar `TODO(LOON)` yer tutucusudur.
- İlk deneme `../13-loon-website` beğenilmedi. Oradan yalnızca altyapı (Lenis, GSAP, i18n, TLink) ve kaydırmaya eşlik eden 3B loon kuşu (`LoonCompanion`, `loonModel`) alındı.

## Tasarım dili (Daima)
- Zemin siyah `#000000` (`--c-bg`, `--c-bg-deep`), yükseltilmiş katman `#111111`, metin beyaz, tek vurgu turuncu `#ff5e00` (`--c-accent`). Tüm sitede hafif grain dokusu var. Yeni renk eklemeden önce `styles/global.css` içindeki token'lara bak.
- Fontlar: `Manrope Variable` (her şey) ve `Geist Mono` (küçük, BÜYÜK HARFLİ etiketler: kategori, bölüm etiketleri, footer başlıkları). Başka font eklenmez.
- Büyük başlıklarda sıkı harf aralığı (-0.04em … -0.06em), satır aralığı 1–1.2. Boyutlar `--fs-*` token'larıyla.
- Köşeler keskin (border-radius yok). Medya tam genişlik ya da 16px kenar boşluğuyla (`--pad`).
- Izgara: masaüstünde 4 sütun. Bölüm etiketi 1. sütunda, içerik 2–3. sütunda, ek öğe 4. sütunda. Mobilde tek sütun.
- Butonlar: turuncu dolu ve beyaz dolu, köşesiz, metin + ok.
- İmza anlar: beyaz preloader (000→100 sayaç, turuncu ilerleme çubuğu), hero altındaki yapışkan showreel (çerçeve büyüyerek tam ekrana açılır, katmanlar alttan açılır), tam genişlik sektör görselleri (ortada başlık + mono etiket, alt kenarda kademeli bulanıklık), footer'da dev LOON® yazısı ve renkli gradyan küre, sayfa geçiş perdesi, kaydırmaya eşlik eden loon kuşu.
- Medya `src/data/media.ts` içinde toplanır: showreel'de videolar (Mixkit), diğer alanlarda fotoğraflar (Unsplash, `photo` kimliğiyle srcset üretilir). Bunlar geçici ücretsiz stok medyadır (`TODO(LOON)`). Medya verilmeyen `Visual` akışkan WebGL gradyanı çizer (`lib/visualRenderer.ts`). Üzerinde metin olan görsellere `visual--dim` eklenir. Başka markaların logosu görünen stok görsel kullanılmaz.

## Teknik
- React + Vite + TypeScript. Sadece frontend. Deploy: Vercel (`vercel.json` SPA rewrite).
- GSAP (ScrollTrigger, SplitText, `useGSAP`) + Lenis. 3B kuş: OGL.
- i18n: i18next. Diller `tr` (varsayılan) ve `en`, URL dil önekli (`/tr/...`, `/en/...`). Arayüz metinleri `src/i18n/tr.ts` / `en.ts` (en, tr tipine uymak zorunda). Veri içerikleri `L` tipiyle (`{ tr, en }`) `src/data/` altında. Yeni metin her iki dile de eklenir.
- İç linkler her zaman `TLink` (perde geçişi + hash kaydırma).

## Yapı
- `providers/` SmoothScroll (Lenis), Transition (preloader, perde, `go()`, `ready`).
- `components/` tekrar kullanılan parçalar, `sections/` ana sayfa bölümleri, `pages/` rotalar, `data/` içerik.
- İletişim bilgileri (e-posta, telefon, adres, saatler, sosyal medya) yalnızca `src/data/site.ts` içinde tanımlanır; bileşenlere elle yazılmaz, `site` nesnesinden okunur. E-posta: loon@loon.com.tr.
- Yer tutucular `TODO(LOON)` ile işaretli: iletişim bilgileri, rakamlar, markalar/işler, görseller.

## Kurallar
- **Responsive zorunlu:** küçük telefon, telefon, tablet, laptop, geniş masaüstü, ultra-wide. Mobil öncelikli yaz, yatay taşma olmasın.
- Dokunmatikte özel imleç kapalı; hover etkileşimlerinin dokunmatik karşılığı olur.
- `prefers-reduced-motion` desteklenir.
- Animasyonlar `transform`/`opacity` ile. WebGL görünmezken çizmez, DPR sınırlı.
- GSAP animasyonları `useGSAP` içinde. Giriş animasyonları `useTransition().ready` bekler.
- Türkçe büyük harf işaretleri (İ, Ğ, Ö, Ü) maskeli animasyonlarda kırpılmamalı (`.sl-mask` üst/alt payı).
- Erişilebilirlik: semantik HTML, klavye ile gezinme, kontrast.
- Dev sunucusunu kullanıcı kendi terminalinde çalıştırır (`server.host: true`, port 5173).
- **Kullanıcıya sormadan tarayıcı testi yapma.**
