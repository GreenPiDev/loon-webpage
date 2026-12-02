import { useRef } from 'react'
import { useLang } from '../i18n'
import { useTitle } from '../lib/useTitle'
import { services, steps } from '../data/services'
import { sectors } from '../data/sectors'
import { stats } from '../data/site'
import { Reveal, SplitReveal, useParallax } from '../components/Reveal'
import { TLink } from '../components/TLink'
import { Visual } from '../components/Visual'
import { pagePhotos } from '../data/media'
import { Button } from '../components/Button'
import './AboutPage.css'

const statText = (s: (typeof stats)[number]) =>
  `${s.prefix ?? ''}${s.plain ? s.value : s.value.toFixed(s.decimals ?? 0)}${s.suffix ?? ''}`

export default function AboutPage() {
  const { t, l, path } = useLang()
  useTitle(t('aboutPage.title'))
  const root = useRef<HTMLDivElement>(null)
  useParallax(root, '[data-parallax]', 14)
  const values = t('aboutPage.values', { returnObjects: true }) as { title: string; text: string }[]

  return (
    <div ref={root} className="aboutp">
      <section className="aboutp__intro wrap">
        <h1 className="sr-only">{t('aboutPage.title')}</h1>
        <SplitReveal as="p" className="aboutp__statement" immediate>
          {t('aboutPage.statement')}
        </SplitReveal>

        <Reveal className="aboutp__cols" stagger={0.08} immediate delay={0.4}>
          <div>
            <h2 className="mono aboutp__head">{t('aboutPage.services')}</h2>
            <ul>
              {services.map((s) => (
                <li key={s.id}>{l(s.title)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mono aboutp__head">{t('aboutPage.process')}</h2>
            <ul>
              {steps.map((s) => (
                <li key={s.title.en}>{l(s.title)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mono aboutp__head">{t('aboutPage.sectors')}</h2>
            <ul>
              {sectors.map((s) => (
                <li key={s.slug}>
                  <TLink to={path(`/sectors/${s.slug}`)} className="ulink">
                    {l(s.name)}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mono aboutp__head">{t('aboutPage.numbers')}</h2>
            <ul>
              {stats.map((s) => (
                <li key={s.label.en}>
                  {statText(s)} {l(s.label)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <Visual hue={24} seed={21} photo={pagePhotos.aboutWide} className="aboutp__visual" data-parallax="14" />

      <section className="section grid4">
        <SplitReveal as="h2" className="label col-label">
          {t('aboutPage.approachLabel')}
        </SplitReveal>
        <div className="col-main">
          <SplitReveal as="p" className="aboutp__lead">
            {t('aboutPage.approach')}
          </SplitReveal>
          <Reveal className="aboutp__cta">
            <Button to={path('/contact')}>{t('about.start')}</Button>
          </Reveal>
        </div>
      </section>

      <section className="section aboutp__values">
        <div className="grid4">
          <SplitReveal as="h2" className="label col-label">
            {t('aboutPage.valuesLabel')}
          </SplitReveal>
        </div>
        <Reveal as="ul" className="aboutp__value-list wrap" stagger={0.1}>
          {values.map((v, i) => (
            <li key={v.title} className="aboutp__value">
              <span className="mono mute">({i + 1})</span>
              <h3>{v.title}</h3>
              <p className="mute">{v.text}</p>
            </li>
          ))}
        </Reveal>
      </section>
    </div>
  )
}
