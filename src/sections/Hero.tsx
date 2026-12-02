import { useRef } from 'react'
import { useLang } from '../i18n'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { useTransition } from '../providers/Transition'
import { Reveal, SplitReveal } from '../components/Reveal'
import './Hero.css'

export function Hero() {
  const { t } = useLang()
  const { ready } = useTransition()
  const root = useRef<HTMLElement>(null)
  const tags = t('hero.tags', { returnObjects: true }) as string[]

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      gsap.from('.hero__scroll', { opacity: 0, y: 16, duration: 1, delay: 0.9 })
      // Kaydırdıkça başlık hafifçe geride kalır
      gsap.to('.hero__bottom', {
        yPercent: 35,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  )

  return (
    <section ref={root} className="hero">
      <div className="hero__top grid4">
        <Reveal as="p" className="mono hero__since col-label" immediate delay={0.5}>
          {t('hero.since')}
        </Reveal>
        <SplitReveal as="p" className="hero__lead col-main" immediate delay={0.55}>
          {t('hero.lead')}
        </SplitReveal>
        <Reveal as="ul" className="hero__tags mono col-side" immediate stagger={0.06} delay={0.6} y={14}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </Reveal>
      </div>

      <div className="hero__bottom">
        <SplitReveal as="h1" className="hero__title" type="chars" immediate delay={0.1}>
          LOON<sup>®</sup> {t('hero.title')}
        </SplitReveal>
        <span className="hero__scroll mono">{t('hero.scroll')}</span>
      </div>
    </section>
  )
}
