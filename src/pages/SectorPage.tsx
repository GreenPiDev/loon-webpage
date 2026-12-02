import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { useTitle } from '../lib/useTitle'
import { findSector, nextSector, sectorWorkCount } from '../data/sectors'
import { Button } from '../components/Button'
import { Reveal, SplitReveal, useParallax } from '../components/Reveal'
import { TLink } from '../components/TLink'
import { Visual } from '../components/Visual'
import { sectorMedia, workPhoto } from '../data/media'
import { WorkCard } from '../components/WorkCard'
import { ArrowRight } from '../components/Icons'
import NotFound from './NotFound'
import './SectorPage.css'

export default function SectorPage() {
  const { slug } = useParams()
  const sector = findSector(slug)
  const { t, l, path } = useLang()
  useTitle(sector ? l(sector.name) : undefined, sector ? l(sector.intro) : undefined)
  const root = useRef<HTMLDivElement>(null)
  useParallax(root, '[data-parallax]', 12)

  if (!sector) return <NotFound />
  const next = nextSector(sector)

  return (
    <div ref={root} className="sectorp" key={sector.slug}>
      <section className="sectorp__hero">
        <Visual hue={sector.hue} seed={3} photo={sectorMedia[sector.slug]?.cover} className="sectorp__hero-visual visual--dim" data-parallax="10" />
        <div className="sectorp__hero-text">
          <Reveal as="p" className="mono" immediate delay={0.2}>
            {t('sector.label')} — {l(sector.short)}
          </Reveal>
          <SplitReveal as="h1" className="sectorp__title" type="chars" immediate>
            {l(sector.name)}
          </SplitReveal>
        </div>
        <div className="edge-blur" />
      </section>

      <section className="section grid4 sectorp__info">
        <div className="col-label">
          <Reveal as="p" className="mono mute">
            {t('sector.label')}
          </Reveal>
          <Reveal as="dl" className="sectorp__facts" stagger={0.06}>
            <div>
              <dt className="mono mute">{t('sector.brands')}</dt>
              <dd>{t('common.brands', { count: sector.brands.length })}</dd>
            </div>
            <div>
              <dt className="mono mute">{t('brand.works')}</dt>
              <dd>{t('common.works', { count: sectorWorkCount(sector) })}</dd>
            </div>
          </Reveal>
        </div>
        <div className="col-main">
          <SplitReveal as="p" className="sectorp__intro">
            {l(sector.intro)}
          </SplitReveal>
          <Reveal className="sectorp__qa">
            <h2>{l(sector.question)}</h2>
            <p className="mute">{l(sector.answer)}</p>
          </Reveal>
          <Reveal className="sectorp__cta">
            <Button to={path('/contact')}>{t('sector.work')}</Button>
          </Reveal>
        </div>
      </section>

      <section className="sectorp__brands">
        {sector.brands.map((b, bi) => (
          <article key={b.slug} className="brand-block grid4">
            <div className="col-label brand-block__head">
              <SplitReveal as="h3" className="label">
                {b.name}
              </SplitReveal>
              <Reveal as="p" className="mono mute">
                {t('common.works', { count: b.works.length })}
              </Reveal>
            </div>
            <div className="col-wide">
              <Reveal as="p" className="brand-block__intro mute">
                {l(b.intro)}
              </Reveal>
              <Reveal className="brand-block__works" stagger={0.08}>
                {b.works.map((w, wi) => (
                  <WorkCard key={wi} work={w} hue={sector.hue} seed={bi * 10 + wi + 40} photo={workPhoto(sector.slug, bi + wi)} />
                ))}
              </Reveal>
              <Reveal>
                <TLink to={path(`/brands/${b.slug}`)} className="ulink brand-block__link">
                  {t('sector.brandPage')} <ArrowRight />
                </TLink>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <TLink to={path(`/sectors/${next.slug}`)} className="next" cursor={t('common.explore')}>
        <Visual hue={next.hue} seed={5} photo={sectorMedia[next.slug]?.cover} className="next__visual visual--dim" data-parallax="10" />
        <div className="next__text">
          <span className="mono">{t('sector.next')}</span>
          <span className="next__name">{l(next.name)}</span>
        </div>
        <div className="edge-blur" />
      </TLink>
    </div>
  )
}
