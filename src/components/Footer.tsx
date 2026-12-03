import { useRef } from 'react'
import { useLang } from '../i18n'
import { site } from '../data/site'
import { sectors } from '../data/sectors'
import { gsap, isTouchDevice, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { useLenis } from '../providers/SmoothScroll'
import { Button } from './Button'
import { ArrowUpRight } from './Icons'
import { SplitReveal } from './Reveal'
import { TLink } from './TLink'
import './Footer.css'

const year = new Date().getFullYear()

export function Footer() {
  const { t, l, path } = useLang()
  const lenis = useLenis()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Dev logo, footer görünür oldukça alttan yükselir
      gsap.fromTo(
        '.footer__mega-inner',
        { yPercent: 55 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer__mega', start: 'top bottom', end: 'bottom bottom', scrub: true } },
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

  const siteLinks = [
    { to: path(''), label: t('nav.home') },
    { to: path('/about'), label: t('nav.about') },
    { to: path('/sectors'), label: t('nav.sectors') },
    { to: `${path('')}#services`, label: t('nav.services') },
    { to: path('/contact'), label: t('nav.contact') },
  ]

  return (
    <footer ref={root} className="footer">
      <div className="footer__orb" aria-hidden="true">
        <div className="footer__orb-spin" />
      </div>

      <div className="footer__cta grid4">
        <SplitReveal as="p" className="footer__cta-title col-wide">
          {t('footer.cta')}
        </SplitReveal>
        <div className="footer__cta-actions col-wide">
          <Button href={site.emailHref}>{site.email}</Button>
          <Button to={path('/contact')} variant="light">
            {t('contact.cta')}
          </Button>
        </div>
      </div>

      <div className="footer__cols grid4">
        <div>
          <h2 className="mono footer__head">{t('footer.site')}</h2>
          <ul>
            {siteLinks.map((s) => (
              <li key={s.to}>
                <TLink to={s.to} className="ulink">
                  {s.label}
                </TLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mono footer__head">{t('footer.sectors')}</h2>
          <ul>
            {sectors.map((s) => (
              <li key={s.slug}>
                <TLink to={path(`/sectors/${s.slug}`)} className="ulink">
                  {l(s.name)}
                </TLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mono footer__head">{t('footer.social')}</h2>
          <ul>
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="ulink">
                  {s.label} <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mono footer__head">{t('contact.label')}</h2>
          <ul>
            <li>
              <a href={site.emailHref} className="ulink">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="ulink">
                {site.phone}
              </a>
            </li>
            {site.offices.map((o) => (
              <li key={l(o.city)} className="mute">
                {l(o.city)}
                {o.address ? ` — ${l(o.address)}` : ''}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom wrap">
        <span>
          © {year} LOON. {t('footer.rights')}
        </span>
        <button type="button" className="ulink" onClick={() => lenis?.scrollTo(0, { duration: 2 })}>
          {t('common.backToTop')} ↑
        </button>
        <span className="mono">{t('hero.title')}</span>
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
