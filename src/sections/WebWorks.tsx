import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../i18n'
import { domainOf, webWorks } from '../data/webWorks'
import { gsap, isTouchDevice, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { Reveal, SplitReveal } from '../components/Reveal'
import { Visual } from '../components/Visual'
import { ArrowUpRight } from '../components/Icons'
import './WebWorks.css'

/**
 * Yayındaki web projeleri: büyük, numaralı satırlar.
 * Masaüstünde (hover) satırın üzerine gelince sitenin ekran görüntüsü imleci izleyerek açılır,
 * hızla hafifçe eğilir. Dokunmatik ve dar ekranlarda görüntü satırın içinde görünür.
 */
export function WebWorks() {
  const { t, l } = useLang()
  const root = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const el = preview.current
      const list = root.current?.querySelector<HTMLElement>('.webworks__list')
      if (!el || !list || isTouchDevice()) return
      const reduce = prefersReducedMotion()
      const dur = reduce ? 0.01 : 0.75
      const xTo = gsap.quickTo(el, 'x', { duration: dur, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: dur, ease: 'power3.out' })
      const rTo = gsap.quickTo(el, 'rotation', { duration: 0.9, ease: 'power3.out' })
      let lastX = 0
      let shown = false
      let settle: gsap.core.Tween | null = null

      const show = (e: PointerEvent) => {
        shown = true
        lastX = e.clientX
        gsap.set(el, { x: e.clientX, y: e.clientY, rotation: 0 })
        gsap.to(el, { scale: 1, autoAlpha: 1, duration: reduce ? 0.01 : 0.7, ease: 'expo.out', overwrite: 'auto' })
      }
      const move = (e: PointerEvent) => {
        if (!shown) return show(e)
        xTo(e.clientX)
        yTo(e.clientY)
        if (reduce) return
        rTo(gsap.utils.clamp(-7, 7, (e.clientX - lastX) * 0.35))
        lastX = e.clientX
        settle?.kill()
        settle = gsap.delayedCall(0.12, () => rTo(0))
      }
      const leave = () => {
        if (!shown) return
        shown = false
        settle?.kill()
        gsap.to(el, { scale: 0.7, autoAlpha: 0, rotation: 0, duration: reduce ? 0.01 : 0.45, ease: 'power3.out', overwrite: 'auto' })
      }

      gsap.set(el, { scale: 0.7, autoAlpha: 0, xPercent: -50, yPercent: -50 })
      list.addEventListener('pointermove', move)
      list.addEventListener('pointerleave', leave)
      // Kaydırınca imleç başka satıra geçmiş olabilir: önizleme kapanır, imleç yeniden oynayınca açılır
      window.addEventListener('wheel', leave, { passive: true })
      return () => {
        settle?.kill()
        list.removeEventListener('pointermove', move)
        list.removeEventListener('pointerleave', leave)
        window.removeEventListener('wheel', leave)
      }
    },
    { scope: root },
  )

  return (
    <section ref={root} className="webworks section" id="web">
      <div className="grid4 webworks__head">
        <SplitReveal as="h2" className="label col-label">
          {t('webWorks.label')}
        </SplitReveal>
        <SplitReveal as="p" className="lead-text col-main">
          {t('webWorks.intro')}
        </SplitReveal>
        <p className="col-side webworks__count mono mute" aria-hidden="true">
          ({String(webWorks.length).padStart(2, '0')})
        </p>
      </div>

      <Reveal as="ul" className="webworks__list" stagger={0.07} y={24}>
        {webWorks.map((w, i) => (
          <li key={w.url} className="webwork" onPointerEnter={() => setActive(i)}>
            <a
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              className="webwork__link"
              data-cursor-label={t('webWorks.visit')}
              onFocus={() => setActive(i)}
            >
              <span className="webwork__num mono" aria-hidden="true">
                ({String(i + 1).padStart(2, '0')})
              </span>
              <span className="webwork__name">{w.name}</span>
              <span className="webwork__meta">
                <span className="mono mute">{l(w.sector)}</span>
                <span className="webwork__domain mono">
                  {domainOf(w.url)}
                  <ArrowUpRight className="webwork__arrow" />
                </span>
              </span>
              <Visual hue={22} seed={i + 3} src={w.image} className="webwork__shot" />
              <span className="sr-only">{t('webWorks.newTab')}</span>
            </a>
          </li>
        ))}
      </Reveal>

      {createPortal(
        <div ref={preview} className="webworks__preview" aria-hidden="true">
          {webWorks.map((w, i) => (
            <img
              key={w.url}
              src={w.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={i === active ? 'is-active' : undefined}
            />
          ))}
        </div>,
        document.body,
      )}
    </section>
  )
}
