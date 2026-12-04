import { useRef } from 'react'
import { gsap, isTouchDevice, prefersReducedMotion, scrub, useGSAP } from '../lib/gsap'
import './Footer.css'

export function Footer() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Dev logo, footer görünür oldukça alttan yükselir; sayfanın en altında tam yerine oturur.
      // Footer rotalar arasında kalıcı, sayfa tetikleyicileri (pin'ler) ondan sonra oluşuyor:
      // refreshPriority -1 ile konumu en son hesaplanır, end 'max' ile sona her zaman ulaşılır.
      gsap.fromTo(
        '.footer__mega-inner',
        { yPercent: 55 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.footer__mega', start: 'top bottom', end: 'max', scrub, refreshPriority: -1 },
        },
      )
      // Küre yavaşça döner, imleci hafifçe izler
      gsap.to('.footer__orb-spin', { rotate: 360, duration: 28, ease: 'none', repeat: -1 })
      if (isTouchDevice()) return
      const orb = root.current?.querySelector('.footer__orb')
      if (!orb) return
      const xTo = gsap.quickTo(orb, 'x', { duration: 2.2, ease: 'power3.out' })
      const yTo = gsap.quickTo(orb, 'y', { duration: 2.2, ease: 'power3.out' })
      const move = (e: PointerEvent) => {
        xTo((e.clientX / window.innerWidth - 0.5) * 120)
        yTo((e.clientY / window.innerHeight - 0.5) * 80)
      }
      window.addEventListener('pointermove', move)
      return () => window.removeEventListener('pointermove', move)
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="footer">
      {/* Küre footer'ın üstüne taşar (önceki bölümle tek kapanış alanı); yan ve alt kenarlar kırpılır */}
      <div className="footer__glow" aria-hidden="true">
        <div className="footer__orb">
          <div className="footer__orb-spin" />
        </div>
      </div>

      <div className="footer__mega" aria-hidden="true">
        <div className="footer__mega-inner">
          LOON<sup>®</sup>
        </div>
        <div className="footer__blur" />
      </div>
    </footer>
  )
}
