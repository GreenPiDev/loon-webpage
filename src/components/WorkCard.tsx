import { useLang } from '../i18n'
import type { Work } from '../data/sectors'
import type { PhotoId } from '../data/media'
import { Visual } from './Visual'
import './WorkCard.css'

/** Tek bir iş: görsel + tür etiketi + başlık. TODO(LOON): gerçek iş görseli/videosu. */
export function WorkCard({ work, hue, seed, photo }: { work: Work; hue: number; seed: number; photo?: PhotoId }) {
  const { t, l } = useLang()
  return (
    <article className="work">
      <Visual
        hue={hue + (seed % 3) * 14 - 14}
        seed={seed}
        photo={photo}
        ratio={work.type === 'reels' || work.type === 'story' ? 9 / 14 : 4 / 5}
        sizes="(min-width: 1100px) 25vw, (min-width: 480px) 40vw, 100vw"
        className={`work__visual work__visual--${work.type}`}
      />
      <p className="work__type mono mute">{t(`workTypes.${work.type}`)}</p>
      <h4 className="work__title">{l(work.title)}</h4>
    </article>
  )
}
