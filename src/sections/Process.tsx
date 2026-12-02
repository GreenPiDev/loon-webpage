import { useRef } from 'react'
import { useLang } from '../i18n'
import { steps } from '../data/services'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { Reveal, SplitReveal } from '../components/Reveal'
import './Process.css'

export function Process() {
  const { t, l } = useLang()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Adımların üst çizgileri kaydırdıkça sırayla dolar
      gsap.fromTo(
        '.step__fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: '.process__steps', start: 'top 85%', end: 'bottom 55%', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="process section" id="process">
      <div className="grid4">
        <SplitReveal as="h2" className="label col-label">
          {t('process.label')}
        </SplitReveal>
        <SplitReveal as="p" className="process__title col-wide">
          {t('process.title')}
        </SplitReveal>
      </div>

      <Reveal as="ol" className="process__steps wrap" stagger={0.1}>
        {steps.map((s, i) => (
          <li key={s.title.en} className="step">
            <div className="step__line">
              <span className="step__fill" />
            </div>
            <span className="step__num mono">
              {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
            <h3 className="step__title">{l(s.title)}</h3>
            <p className="step__text mute">{l(s.text)}</p>
          </li>
        ))}
      </Reveal>

      <div className="grid4">
        <Reveal as="p" className="process__outro mono col-wide">
          {t('process.outro')}
        </Reveal>
      </div>
    </section>
  )
}
