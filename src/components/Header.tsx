import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang, type Lang } from '../i18n'
import { gsap, useGSAP } from '../lib/gsap'
import { useLenis, useLenisScroll } from '../providers/SmoothScroll'
import { useTransition } from '../providers/Transition'
import { site } from '../data/site'
import { ArrowUpRight } from './Icons'
import { TLink } from './TLink'
import './Header.css'

/** Dil değiştirince aynı sayfanın diğer dildeki adresi */
function useSwitchPath() {
  const { pathname, hash } = useLocation()
  return (to: Lang) => pathname.replace(/^\/(tr|en)(?=\/|$)/, `/${to}`) + hash
}

export function Header() {
  const { t, lang, path } = useLang()
  const { ready } = useTransition()
  const lenis = useLenis()
  const root = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  const switchPath = useSwitchPath()
  const { pathname } = useLocation()

  const links = [
    { to: path(''), label: t('nav.home') },
    { to: path('/about'), label: t('nav.about') },
    { to: path('/sectors'), label: t('nav.sectors') },
    { to: `${path('')}#services`, label: t('nav.services') },
    { to: `${path('')}#process`, label: t('nav.process') },
  ]

  // Aşağı inerken gizlen, yukarı çıkınca geri gel
  useLenisScroll((l) => {
    const y = l.scroll
    const down = y > last.current
    if (Math.abs(y - last.current) > 4) setHidden(down && y > 120)
    last.current = y
  })

  // Menü açıkken sayfa kaymasın
  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open, lenis])

  // Sayfa değişince menü kapansın
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Giriş (yalnızca ilk açılışta)
  const entered = useRef(false)
  useGSAP(
    () => {
      if (!ready || entered.current) return
      entered.current = true
      gsap.from('.header__in', { yPercent: -120, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.2 })
    },
    { scope: root, dependencies: [ready] },
  )

  // Mobil menü
  useGSAP(
    () => {
      const el = menu.current
      if (!el) return
      if (open) {
        gsap
          .timeline()
          .set(el, { visibility: 'visible' })
          .fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' })
          .fromTo('.menu__link span', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05 }, '-=0.35')
          .fromTo('.menu__foot > *', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 }, '-=0.6')
      } else if (el.style.visibility === 'visible') {
        gsap
          .timeline()
          .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut' })
          .set(el, { visibility: 'hidden' })
      }
    },
    { scope: root, dependencies: [open] },
  )

  return (
    <header ref={root} className={`header ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#main" className="sr-only">
        {t('common.skip')}
      </a>
      <div className="header__bar">
        <TLink to={path('')} className="header__logo header__in" aria-label="LOON — Ana sayfa">
          LOON<sup>®</sup>
        </TLink>

        <nav className="header__nav" aria-label="Ana menü">
          {links.map((l) => (
            <TLink key={l.to} to={l.to} className="header__link header__in">
              <span>{l.label}</span>
              <span aria-hidden="true">{l.label}</span>
            </TLink>
          ))}
        </nav>

        <div className="header__right">
          <div className="header__lang header__in mono" role="group" aria-label={t('nav.language')}>
            {(['tr', 'en'] as const).map((l) => (
              <TLink key={l} to={switchPath(l)} className={l === lang ? 'is-active' : ''} aria-current={l === lang ? 'true' : undefined} hrefLang={l}>
                {l}
              </TLink>
            ))}
          </div>
          <TLink to={path('/contact')} className="header__link header__contact header__in">
            <span>{t('nav.contact')}</span>
            <span aria-hidden="true">{t('nav.contact')}</span>
          </TLink>
          <button
            type="button"
            className="header__burger header__in"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="mono">{open ? t('nav.close') : t('nav.menu')}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={menu} id="menu" className="menu" aria-hidden={!open}>
        <nav className="menu__nav">
          {[...links, { to: path('/contact'), label: t('nav.contact') }].map((l, i) => (
            <TLink key={l.to} to={l.to} className="menu__link" onNavigate={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span>
                <em className="mono">{String(i + 1).padStart(2, '0')}</em>
                {l.label}
              </span>
            </TLink>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`} className="ulink" tabIndex={open ? 0 : -1}>
            {site.email}
          </a>
          <div className="menu__social">
            {site.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink mono" tabIndex={open ? 0 : -1}>
                {s.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
