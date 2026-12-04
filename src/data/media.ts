/**
 * Ücretsiz stok medya (geçici).
 * - Fotoğraflar: Unsplash (Unsplash License: ticari kullanım serbest, atıf gerekmez). https://unsplash.com/license
 * - Videolar: Mixkit (Mixkit Free License: ticari kullanım serbest). https://mixkit.co/license/
 * TODO(LOON): Gerçek proje görselleri/videoları gelince burası değişir.
 * Showreel videoları projede tutulur: `public/media/reel/` (720p H.264, sessiz, CRF 28, faststart).
 * Her videonun yanında ilk karesinden alınmış bir .jpg poster vardır; video yüklenene kadar o görünür.
 */

/** Unsplash fotoğraf kimliği (images.unsplash.com/photo-<id>) */
export type PhotoId = string

export const photoUrl = (id: PhotoId, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ''}&q=78&auto=format&fit=crop`

export const photoSrcSet = (id: PhotoId, ratio?: number) =>
  [640, 960, 1400, 2000, 2600]
    .map((w) => `${photoUrl(id, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`)
    .join(', ')

const reel = (name: string) => ({ video: `/media/reel/${name}.mp4`, poster: `/media/reel/${name}.jpg` })

/** Hero altındaki showreel katmanları (Daima'da üst bölüm videolardan oluşur). Kaynak: Mixkit. */
export const reelVideos = [
  { ...reel('ink'), hue: 220 }, // koyu mürekkep akışı (Mixkit 44818)
  { ...reel('ripples'), hue: 200 }, // su halkaları (Mixkit 568)
  { ...reel('burst'), hue: 20 }, // turuncu-mavi mürekkep patlaması (Mixkit 45675)
  { ...reel('lake'), hue: 10 }, // gün batımında göl (Mixkit 5002)
]

/** Sektör kapakları ve iş görselleri havuzu */
export const sectorMedia: Record<string, { cover: PhotoId; works: PhotoId[] }> = {
  emlak: {
    cover: '1527576539890-dfa815648363',
    works: ['1479839672679-a46483c0e7c8', '1486718448742-163732cd1544', '1574848296471-28f79a036f79'],
  },
  dental: {
    cover: '1629909613654-28e377c37b09',
    works: ['1606811971618-4486d14f3f99', '1598256989800-fe5f95da9787', '1677026010083-78ec7f1b84ed'],
  },
  'pub-restoran': {
    cover: '1568644396922-5c3bfae12521',
    works: ['1740329153992-5ca53b038a33', '1632838874745-042652fa5d8e', '1587586938813-86ecb4fff35d'],
  },
  'kafe-pastane': {
    cover: '1623334044303-241021148842',
    works: ['1763207291761-e27bb059d851', '1691480162735-9b91238080f6', '1600521853186-93b88b3a07b0'],
  },
  'egitim-ve-kurumlar': {
    cover: '1509062522246-3755977927d7',
    works: ['1771765812031-22653b4c70a6', '1786398018361-ddb60e239b3c', '1636202339022-7d67f7447e3a'],
  },
  tarim: {
    cover: '1777063012749-fc1a709aa617',
    works: ['1743742566156-f1745850281a', '1771684512143-88bdb34782fa', '1600266189529-58cc5dc3d63d'],
  },
  'mobilya-tasarim': {
    cover: '1758915753451-b478b4e6f920',
    works: ['1634712282287-14ed57b9cc89', '1597425842320-de0c26b33327', '1712668401428-df42b8bd93fc'],
  },
  'guzellik-kisisel-bakim': {
    cover: '1778517436057-4ed5f9fe95bd',
    works: ['1761718209835-c8586b7dcac0', '1585945037805-5fd82c2e60b1', '1573461160327-b450ce3d8e7f'],
  },
  otomotiv: {
    cover: '1549064233-945d7063292f',
    works: ['1494363608357-c7fa659e7325', '1421473634087-a7e9e8e6c5bb', '1623182102060-66cc19d386ad'],
  },
}

export const workPhoto = (slug: string, i: number) => {
  const m = sectorMedia[slug]
  return m ? m.works[i % m.works.length] : undefined
}

/** Sayfa görselleri */
export const pagePhotos = {
  aboutWide: '1783869085187-62b92c4f053d', // çekim ekibi
  contact: '1620122303020-87ec826cf70d', // siyah-beyaz portre (Daima iletişim sayfası gibi)
}
