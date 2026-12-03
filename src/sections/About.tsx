import { useLang } from '../i18n'
import { Button } from '../components/Button'
import { Reveal, SplitReveal } from '../components/Reveal'
import './About.css'

export function About() {
  const { t, path } = useLang()

  return (
    <section className="about section" id="about">
      <div className="grid4 about__grid">
        <SplitReveal as="h2" className="label col-label">
          {t('about.label')}
        </SplitReveal>
        <div className="col-main about__body">
          <SplitReveal as="p" className="lead-text">
            {t('about.text')}
          </SplitReveal>
          <Reveal className="about__actions" stagger={0.08} y={16}>
            <Button to={path('/about')}>{t('about.more')}</Button>
            <Button to={path('/contact')} variant="light">
              {t('about.start')}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
