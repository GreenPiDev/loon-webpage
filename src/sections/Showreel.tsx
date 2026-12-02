import { useRef } from 'react'
import { useLang } from '../i18n'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { Visual } from '../components/Visual'
import { reelVideos } from '../data/media'
import './Showreel.css'

// TODO(LOON): gerçek showreel videoları gelince data/media.ts güncellenir
const LAYERS = reelVideos

/**
 * Hero'nun altındaki yapışkan showreel. Bölüm yükselirken çerçeve büyüyerek tam ekrana açılır;
 * sonra kaydırdıkça katmanlar alttan açılır, ortada LOON® sabit kalır.
 */
export function Showreel() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  const index = useRef<HTMLSpanElement>(null)
  const caption = useRef<HTMLSpanElement>(null)
  const captions = t('showreel.caption', { returnObjects: true }) as string[]

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const layers = gsap.utils.toArray<HTMLElement>('.reel__layer')

      gsap.fromTo(
        '.reel__frame',
        { clipPath: 'inset(14% 22% 14% 22%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
        },
      )
      gsap.fromTo(
        '.reel__brand',
        { scale: 0.72 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true } },
      )

      let current = 0
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const i = Math.min(layers.length - 1, Math.floor(self.progress * layers.length * 0.999 + 0.25))
            if (i === current) return
            current = i
            if (index.current) index.current.textContent = String(i + 1).padStart(2, '0')
            if (caption.current) {
              gsap.fromTo(caption.current, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'expo.out' })
              caption.current.textContent = captions[i] ?? ''
            }
          },
        },
      })
      layers.forEach((layer, i) => {
        if (i === 0) return
        tl.fromTo(layer, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 })
        tl.fromTo(layer.querySelector('.visual__media'), { yPercent: 18 }, { yPercent: 0, duration: 1 }, '<')
        tl.to(layers[i - 1].querySelector('.visual__media'), { yPercent: -12, duration: 1 }, '<')
      })
      tl.to({}, { duration: 0.35 })
    },
    { scope: root, dependencies: [captions.join()], revertOnUpdate: true },
  )

  return (
    <section ref={root} className="reel" aria-label={t('showreel.label')}>
      <div className="reel__sticky">
        <div className="reel__frame">
          {LAYERS.map((l, i) => (
            <div key={i} className="reel__layer" style={{ zIndex: i }}>
              <Visual hue={l.hue} seed={i + 1} video={l.video} className="reel__visual visual--dim" />
            </div>
          ))}
          <div className="reel__shade" />
          <div className="reel__brand" aria-hidden="true">
            LOON<sup>®</sup>
          </div>
          <div className="reel__meta mono">
            <span>{t('showreel.label')} — 2026</span>
            <span className="reel__caption-wrap">
              <span ref={caption} className="reel__caption">
                {captions[0]}
              </span>
            </span>
            <span>
              <span ref={index}>01</span> / {String(LAYERS.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
