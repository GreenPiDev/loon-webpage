import { useRef } from 'react'
import { useLang } from '../i18n'
import { useTitle } from '../lib/useTitle'
import { sectorWorkCount, sectors } from '../data/sectors'
import { Reveal, SplitReveal, useParallax } from '../components/Reveal'
import { TLink } from '../components/TLink'
import { Visual } from '../components/Visual'
import { sectorMedia } from '../data/media'
import './SectorsPage.css'

export default function SectorsPage() {
  const { t, l, path } = useLang()
  useTitle(t('sectorsPage.title'))
  const root = useRef<HTMLDivElement>(null)
  useParallax(root, '[data-parallax]', 8)

  return (
    <div ref={root} className="sectorsp">
      <header className="sectorsp__head wrap">
        <SplitReveal as="h1" className="sectorsp__title" type="chars" immediate>
          {t('sectorsPage.title')}
        </SplitReveal>
        <Reveal as="span" className="sectorsp__count" immediate delay={0.3}>
          ({String(sectors.length).padStart(2, '0')})
        </Reveal>
      </header>
      <div className="grid4 sectorsp__intro">
        <Reveal as="p" className="col-main mute" immediate delay={0.4}>
          {t('sectorsPage.intro')}
        </Reveal>
      </div>

      <ul className="sectorsp__grid wrap">
        {sectors.map((s, i) => (
          <Reveal as="li" key={s.slug} className="scard">
            <TLink to={path(`/sectors/${s.slug}`)} className="scard__link" cursor={t('common.explore')}>
              <Visual hue={s.hue} seed={i + 31} photo={sectorMedia[s.slug]?.cover} ratio={4 / 5} sizes="(min-width: 760px) 50vw, 100vw" className="scard__visual" data-parallax="8" />
              <div className="scard__info">
                <h2 className="scard__name">{l(s.name)}</h2>
                <span className="mono mute">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="scard__meta mono mute">
                {l(s.short)} · {t('common.brands', { count: s.brands.length })} · {t('common.works', { count: sectorWorkCount(s) })}
              </p>
            </TLink>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
