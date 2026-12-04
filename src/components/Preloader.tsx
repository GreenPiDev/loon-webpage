import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { Logo } from './Logo'
import './Preloader.css'

const pad = (n: number) => String(Math.round(n)).padStart(3, '0')

/**
 * Açılış ekranı: 000'dan 100'e sayan dev sayaç, ortada logo, altta turuncu ilerleme çubuğu.
 * Fontlar yüklenmeden 100'e varmaz; böylece metin bölme animasyonları doğru ölçülür.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const { t } = useTranslation()

  useGSAP(
    () => {
      const state = { p: 0 }
      const bar = '.preloader__bar'
      const render = () => {
        if (count.current) count.current.textContent = pad(state.p)
        gsap.set(bar, { scaleX: state.p / 100 })
      }
      const fast = prefersReducedMotion()
      const fonts = document.fonts?.ready ?? Promise.resolve()

      const tl = gsap.timeline()
      tl.from('.preloader__brand, .preloader__loading', { opacity: 0, y: 12, duration: 0.6, stagger: 0.08 })
        .from('.preloader__count', { yPercent: 100, duration: 0.9, ease: 'expo.out' }, 0)
        .to(state, { p: 78, duration: fast ? 0.3 : 1.5, ease: 'power2.inOut', onUpdate: render }, 0.1)

      let cancelled = false
      Promise.all([fonts, tl.then()]).then(() => {
        if (cancelled) return
        gsap
          .timeline()
          .to(state, { p: 100, duration: fast ? 0.2 : 0.6, ease: 'power2.out', onUpdate: render })
          .to('.preloader__count', { yPercent: -110, duration: 0.6, ease: 'expo.in' }, '+=0.15')
          .to('.preloader__brand, .preloader__loading', { opacity: 0, y: -10, duration: 0.4, ease: 'power2.in' }, '<')
          .to(bar, { opacity: 0, duration: 0.3 }, '<')
          // Bir sonraki adımı (perdenin açılması) context dışına çıkar
          .call(() => window.setTimeout(onDone, 0))
      })
      return () => {
        cancelled = true
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="preloader">
      <div className="preloader__count-wrap">
        <span ref={count} className="preloader__count">
          000
        </span>
      </div>
      <div className="preloader__brand">
        {/* Açılış ekranı beyaz: siyah logo */}
        <Logo tone="dark" alt="LOON" />
      </div>
      <div className="preloader__loading mono">{t('preloader.loading')}</div>
      <div className="preloader__bar" />
    </div>
  )
}
