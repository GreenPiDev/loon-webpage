import { useRef, type CSSProperties } from 'react'
import { useLang } from '../i18n'
import { sectorWorkCount, sectors } from '../data/sectors'
import { gsap, useGSAP } from '../lib/gsap'
import { SplitReveal, useParallax } from '../components/Reveal'
import { TLink } from '../components/TLink'
import { Visual } from '../components/Visual'
import { sectorMedia } from '../data/media'
import './Featured.css'

const COLS = 3
/** Kart yükseklikleri (yükseklik / genişlik). Sütun toplamları yakın tutulur ki alt kenar dengeli bitsin. */
const HEIGHTS = [1.35, 1.0, 1.25, 0.95, 1.4, 1.05, 1.2, 1.1, 1.3]
/** Sütunların kaydırmadaki yolu (px): ortadaki aşağıdan başlar ve en hızlı yükselir. */
const DRIFT: [number, number][] = [
  [0, -60],
  [160, -160],
  [60, -110],
]

/** Sektörler: 3 sütunlu, bitişik, farklı boylarda kartlar. Sütunlar farklı hızda kayar, görseller kaydırdıkça nefes alır. */
export function Featured() {
  const { t, l, path } = useLang()
  const root = useRef<HTMLElement>(null)
  useParallax(root, '[data-parallax]', 10)

  const columns = Array.from({ length: COLS }, (_, c) => sectors.map((s, i) => ({ s, i })).filter(({ i }) => i % COLS === c))

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.feature').forEach((el) => {
          // Nefes alma: kart kutusu sabit (tam bitişik), içindeki görsel girerken yakından
          // başlayıp ortada açılır, çıkarken yeniden yaklaşır
          const visual = el.querySelector('.feature__visual')
          if (visual)
            gsap
              .timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
              .fromTo(visual, { scale: 1.22 }, { scale: 1, ease: 'power2.out', duration: 1 })
              .to(visual, { scale: 1.12, ease: 'power2.in', duration: 1 }, '+=0.3')

          gsap.from(el.querySelectorAll('.feature__title, .feature__meta'), {
            yPercent: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 75%', once: true },
          })
        })
      })

      // Sütunlar farklı hızda: yalnızca 3 sütunlu düzende
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.featured__col').forEach((col, c) => {
          const [from, to] = DRIFT[c]
          gsap.fromTo(
            col,
            { y: from },
            { y: to, ease: 'none', scrollTrigger: { trigger: '.featured__grid', start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="featured" id="sectors">
      <div className="grid4 featured__head">
        <SplitReveal as="h2" className="label col-label">
          {t('sectors.label')}
        </SplitReveal>
        <SplitReveal as="p" className="lead-text col-main">
          {t('sectors.intro')}
        </SplitReveal>
      </div>

      <div className="featured__grid">
        {columns.map((items, c) => (
          <div key={c} className="featured__col">
            {items.map(({ s, i }) => (
              <TLink
                key={s.slug}
                to={path(`/sectors/${s.slug}`)}
                className="feature"
                cursor={t('common.explore')}
                style={{ '--h': HEIGHTS[i % HEIGHTS.length], order: i } as CSSProperties}
              >
                <Visual
                  hue={s.hue}
                  seed={i + 11}
                  photo={sectorMedia[s.slug]?.cover}
                  ratio={1 / HEIGHTS[i % HEIGHTS.length]}
                  sizes="(min-width: 900px) 38vw, 100vw"
                  className="feature__visual visual--dim"
                  data-parallax="10"
                />
                <span className="feature__index mono" aria-hidden="true">
                  ({String(i + 1).padStart(2, '0')})
                </span>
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
        ))}
      </div>
    </section>
  )
}
