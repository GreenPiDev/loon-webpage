import { useRef } from 'react'
import { useLang } from '../i18n'
import { featuredSectors, sectorWorkCount, sectors } from '../data/sectors'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { SplitReveal, Reveal, useParallax } from '../components/Reveal'
import { TLink } from '../components/TLink'
import { Visual } from '../components/Visual'
import { sectorMedia } from '../data/media'
import './Featured.css'

/** Daima "Featured Works" karşılığı: öne çıkan sektörler tam genişlik görsellerle. */
export function Featured() {
  const { t, l, path } = useLang()
  const root = useRef<HTMLElement>(null)
  useParallax(root, '[data-parallax]', 12)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<HTMLElement>('.feature').forEach((el) => {
        gsap.from(el.querySelectorAll('.feature__title, .feature__meta'), {
          yPercent: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 55%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="featured" id="sectors">
      <div className="featured__head wrap">
        <SplitReveal as="h2" className="featured__title">
          {t('sectors.title')}
        </SplitReveal>
        <Reveal as="span" className="featured__count">
          ({String(sectors.length).padStart(2, '0')})
        </Reveal>
      </div>
      <div className="grid4 featured__intro">
        <Reveal as="p" className="col-main mute">
          {t('sectors.intro')}
        </Reveal>
      </div>

      <div className="featured__list">
        {featuredSectors.map((s, i) => (
          <TLink key={s.slug} to={path(`/sectors/${s.slug}`)} className="feature" cursor={t('common.explore')}>
            <Visual hue={s.hue} seed={i + 11} photo={sectorMedia[s.slug]?.cover} className="feature__visual visual--dim" data-parallax="12" />
            <div className="feature__shade" />
            <div className="feature__text">
              <h3 className="feature__title">{l(s.name)}</h3>
              <p className="feature__meta mono">
                {l(s.short)} · {t('common.works', { count: sectorWorkCount(s) })}
              </p>
            </div>
            <div className="edge-blur" />
          </TLink>
        ))}
      </div>

      <TLink to={path('/sectors')} className="featured__all" cursor={t('common.view')}>
        <span className="featured__all-text">
          {t('sectors.all')} ({sectors.length})
        </span>
      </TLink>
    </section>
  )
}
