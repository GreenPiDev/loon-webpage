import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang, type Lang } from '../i18n'
import { gsap, useGSAP } from '../lib/gsap'
import { useLenis, useLenisScroll } from '../providers/SmoothScroll'
import { useTransition } from '../providers/Transition'
import { site } from '../data/site'
import { ArrowUpRight, MailIcon, SocialIcon } from './Icons'
import { Logo } from './Logo'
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
  const travel = useRef(0)
  const switchPath = useSwitchPath()
  const other = lang === 'tr' ? 'en' : 'tr'
  const { pathname } = useLocation()

  const links = [
    { to: path(''), label: t('nav.home') },
    { to: path('/about'), label: t('nav.about') },
    { to: path('/sectors'), label: t('nav.sectors') },
    { to: `${path('')}#services`, label: t('nav.services') },
    { to: `${path('')}#process`, label: t('nav.process') },
  ]

  // Aşağı inerken gizlen, yukarı çıkınca geri gel
  // Lenis yumuşak kaydırdığı için kare başına fark küçük olabilir: yön değişiminden
  // bu yana biriken mesafeye bakılır. En üstte her zaman görünür.
  useLenisScroll((l) => {
    const y = Math.max(0, l.scroll)
    const delta = y - last.current
    last.current = y
    if (y < 120) {
      travel.current = 0
      setHidden(false)
      return
    }
    if (delta === 0) return
    // Yön değiştiyse sayaç sıfırdan başlar
    if (Math.sign(delta) !== Math.sign(travel.current)) travel.current = 0
    travel.current += delta
    if (travel.current > 12) setHidden(true)
    else if (travel.current < -12) setHidden(false)
  })

  // Sayfa değişince header görünür başlasın
  useEffect(() => {
    travel.current = 0
    setHidden(false)
  }, [pathname])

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
          <Logo tone="light" className="header__logo-img" />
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
          {/* Yalnızca diğer dil görünür: tıklayınca o dile geçer */}
          <TLink
            to={switchPath(other)}
            className="header__lang header__in mono"
            hrefLang={other}
            lang={other}
            aria-label={t('nav.switchTo')}
          >
            {other}
          </TLink>
          <TLink to={path('/contact')} className="header__link header__contact header__in">
            <span>{t('nav.contact')}</span>
            <span aria-hidden="true">{t('nav.contact')}</span>
          </TLink>
          <button
            type="button"
            className="header__burger header__in"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? t('nav.close') : t('nav.menu')}
            onClick={() => setOpen((v) => !v)}
          >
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
          <a href={site.emailHref} className="ulink social-link" tabIndex={open ? 0 : -1}>
            <MailIcon className="social-icon" />
            {site.email}
          </a>
          <div className="menu__social">
            {site.social.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="ulink social-link"
                aria-label={`${s.label}: ${s.handle}`}
                tabIndex={open ? 0 : -1}
              >
                <SocialIcon id={s.id} className="social-icon" />
                {s.handle} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
