import { useLang } from '../i18n'
import { stats } from '../data/site'
import { Counter } from '../components/Counter'
import { Reveal, SplitReveal } from '../components/Reveal'
import './Numbers.css'

export function Numbers() {
  const { t, l } = useLang()
  return (
    <section className="numbers section" id="numbers">
      <div className="grid4 numbers__head">
        <SplitReveal as="h2" className="label col-label">
          {t('numbers.label')}
        </SplitReveal>
        <SplitReveal as="p" className="lead-text col-main">
          {t('numbers.text')}
        </SplitReveal>
      </div>
      <Reveal as="ul" className="numbers__list grid4" stagger={0.08}>
        {stats.map((s) => (
          <li key={s.label.en} className="stat">
            <Counter stat={s} className="stat__value" />
            <span className="stat__label mono">{l(s.label)}</span>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
