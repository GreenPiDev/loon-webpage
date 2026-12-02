import { useRef } from 'react'
import { useLang } from '../i18n'
import { Button } from '../components/Button'
import { Reveal, SplitReveal, useParallax } from '../components/Reveal'
import { Visual } from '../components/Visual'
import { pagePhotos } from '../data/media'
import './About.css'

export function About() {
  const { t, path } = useLang()
  const root = useRef<HTMLElement>(null)
  useParallax(root)

  return (
    <section ref={root} className="about section" id="about">
      <div className="grid4 about__grid">
        <SplitReveal as="h2" className="label col-label">
          {t('about.label')}
        </SplitReveal>
        <div className="col-main about__body">
          <SplitReveal as="p" className="about__text">
            {t('about.text')}
          </SplitReveal>
          <Reveal className="about__actions" stagger={0.08} y={16}>
            <Button to={path('/about')}>{t('about.more')}</Button>
            <Button to={path('/contact')} variant="light">
              {t('about.start')}
            </Button>
          </Reveal>
        </div>
        <div className="col-side about__side">
          <Visual hue={200} seed={7} photo={pagePhotos.aboutSide} ratio={3 / 4} sizes="(min-width: 900px) 14rem, 100vw" className="about__visual" data-parallax="" />
        </div>
      </div>
    </section>
  )
}
