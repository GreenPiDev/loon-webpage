import { useRef } from 'react'
import { useLang } from '../i18n'
import { gsap, prefersReducedMotion, scrub, useGSAP } from '../lib/gsap'
import { useTransition } from '../providers/Transition'
import { SplitReveal } from '../components/Reveal'
import './Hero.css'

export function Hero() {
  const { t } = useLang()
  const { ready } = useTransition()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      // Kaydırdıkça başlık hafifçe geride kalır
      gsap.to('.hero__bottom', {
        yPercent: 35,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub },
      })
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  )

  return (
    <section ref={root} className="hero">
      <div className="hero__bottom">
        <SplitReveal as="h1" className="hero__title" type="chars" immediate delay={0.1}>
          LOON<sup>®</sup> {t('hero.title')}
        </SplitReveal>
      </div>
    </section>
  )
}
