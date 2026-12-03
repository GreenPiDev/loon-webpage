import { useState } from 'react'
import { useLang } from '../i18n'
import { services } from '../data/services'
import { Reveal, SplitReveal } from '../components/Reveal'
import './Services.css'

/** Numaralı hizmet satırları. Tıklayınca/dokununca açılır, açıklama ve etiketleri gösterir. */
export function Services() {
  const { t, l } = useLang()
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section className="services section" id="services">
      <div className="grid4 services__grid">
        <div className="col-label services__head">
          <SplitReveal as="h2" className="label">
            {t('services.label')}
          </SplitReveal>
          <SplitReveal as="p" className="lead-text services__sub">
            {t('services.title')}
          </SplitReveal>
        </div>
        <Reveal as="ul" className="col-wide services__list" stagger={0.06} y={20}>
          {services.map((s, i) => {
            const isOpen = open === s.id
            return (
              <li key={s.id} className={`service ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="service__row"
                  aria-expanded={isOpen}
                  aria-controls={`service-${s.id}`}
                  onClick={() => setOpen(isOpen ? null : s.id)}
                >
                  <span className="service__num">({i + 1})</span>
                  <span className="service__title">{l(s.title)}</span>
                  <span className="service__icon" aria-hidden="true" />
                </button>
                <div className="service__panel" id={`service-${s.id}`} role="region">
                  <div className="service__panel-inner">
                    <p className="service__text">{l(s.text)}</p>
                    <ul className="service__tags">
                      {s.tags.map((tag) => (
                        <li key={tag.en} className="mono">
                          {l(tag)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
