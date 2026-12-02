import { useParams } from 'react-router-dom'
import { useLang } from '../i18n'
import { useTitle } from '../lib/useTitle'
import { findBrand } from '../data/sectors'
import { Reveal, SplitReveal } from '../components/Reveal'
import { TLink } from '../components/TLink'
import { WorkCard } from '../components/WorkCard'
import { workPhoto } from '../data/media'
import { ArrowUpRight } from '../components/Icons'
import { Button } from '../components/Button'
import NotFound from './NotFound'
import './BrandPage.css'

export default function BrandPage() {
  const { slug } = useParams()
  const found = findBrand(slug)
  const { t, l, path } = useLang()
  useTitle(found?.brand.name, found ? l(found.brand.intro) : undefined)

  if (!found) return <NotFound />
  const { brand, sector } = found

  return (
    <div className="brandp" key={brand.slug}>
      <header className="brandp__head wrap">
        <Reveal as="p" className="mono mute" immediate delay={0.2}>
          {t('brand.label')} —{' '}
          <TLink to={path(`/sectors/${sector.slug}`)} className="ulink">
            {l(sector.name)}
          </TLink>
        </Reveal>
        <SplitReveal as="h1" className="brandp__title" type="chars" immediate>
          {brand.name}
        </SplitReveal>
      </header>

      <section className="grid4 brandp__info">
        <Reveal as="p" className="mono mute col-label">
          {t('common.works', { count: brand.works.length })}
        </Reveal>
        <div className="col-main">
          <SplitReveal as="p" className="brandp__intro">
            {l(brand.intro)}
          </SplitReveal>
          {brand.website && (
            <Reveal>
              <a href={brand.website} target="_blank" rel="noreferrer" className="ulink brandp__site">
                {t('brand.website')} <ArrowUpRight />
              </a>
            </Reveal>
          )}
        </div>
      </section>

      <Reveal className="brandp__works wrap" stagger={0.08}>
        {brand.works.map((w, i) => (
          <WorkCard key={i} work={w} hue={sector.hue} seed={i + 60} photo={workPhoto(sector.slug, i)} />
        ))}
      </Reveal>

      <div className="brandp__foot wrap">
        <Button to={path(`/sectors/${sector.slug}`)} variant="ghost">
          {t('brand.back')}
        </Button>
        <Button to={path('/contact')}>{t('sector.work')}</Button>
      </div>
    </div>
  )
}
