import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { gsap, prefersReducedMotion, ScrollTrigger, SplitText, scrub, useGSAP } from '../lib/gsap'
import { useTransition } from '../providers/Transition'
import { useLang } from '../i18n'

type SplitProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  style?: CSSProperties
  /** lines: satır satır maskeden yükselir. chars: harf harf. */
  type?: 'lines' | 'chars'
  delay?: number
  stagger?: number
  /** Kaydırmayı beklemeden (sayfa açılınca) oynat */
  immediate?: boolean
  id?: string
}

/** Metni satır ya da harflere bölüp maskeden yükselterek gösterir (Daima tarzı). */
export function SplitReveal({ as: Tag = 'div', children, className, style, type = 'lines', delay = 0, stagger, immediate, id }: SplitProps) {
  const ref = useRef<HTMLElement>(null)
  const { ready } = useTransition()
  // SplitText metni DOM'da böldüğü için React dil değişince metni güncelleyemez:
  // dil değişince öğe yeniden kurulur ve yeniden bölünür.
  const { lang } = useLang()

  useGSAP(
    () => {
      const el = ref.current
      if (!el || !ready || prefersReducedMotion()) return
      const split = SplitText.create(el, {
        type: type === 'chars' ? 'lines,words,chars' : 'lines',
        mask: 'lines',
        linesClass: 'sl',
        autoSplit: true,
        onSplit(self) {
          const targets = type === 'chars' ? self.chars : self.lines
          return gsap.from(targets, {
            yPercent: 115,
            duration: type === 'chars' ? 1.1 : 1.25,
            ease: 'expo.out',
            stagger: stagger ?? (type === 'chars' ? 0.022 : 0.085),
            delay,
            scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 90%', once: true },
          })
        },
      })
      return () => split.revert()
    },
    { dependencies: [ready, lang], revertOnUpdate: true },
  )

  return (
    <Tag key={lang} ref={ref} className={className} id={id} style={{ ...style, visibility: ready ? undefined : 'hidden' }}>
      {children}
    </Tag>
  )
}

type RevealProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  style?: CSSProperties
  /** Doğrudan çocukları sırayla göster */
  stagger?: number
  y?: number
  delay?: number
  immediate?: boolean
  id?: string
}

/** Öğeyi (ya da çocuklarını sırayla) aşağıdan yukarı belirginleştirir. */
export function Reveal({ as: Tag = 'div', children, className, style, stagger, y = 32, delay = 0, immediate, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const { ready } = useTransition()

  useGSAP(
    () => {
      const el = ref.current
      if (!el || !ready || prefersReducedMotion()) return
      const targets = stagger !== undefined ? Array.from(el.children) : el
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: stagger ?? 0,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 90%', once: true },
      })
    },
    { dependencies: [ready], revertOnUpdate: true },
  )

  return (
    <Tag ref={ref} className={className} id={id} style={{ ...style, visibility: ready ? undefined : 'hidden' }}>
      {children}
    </Tag>
  )
}

/**
 * Kapsayıcı içindeki `.visual__media` öğelerine kaydırmaya bağlı paralaks verir.
 * amount: yüzde cinsinden kayma.
 */
export function useParallax(scope: React.RefObject<HTMLElement | null>, selector = '[data-parallax]', amount = 10) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<HTMLElement>(selector, scope.current).forEach((box) => {
        const media = box.querySelector('.visual__media') ?? box.firstElementChild
        if (!media) return
        const a = Number(box.dataset.parallax) || amount
        gsap.fromTo(
          media,
          { yPercent: -a, scale: 1 + (a * 2.2) / 100 },
          {
            yPercent: a,
            ease: 'none',
            scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub },
          },
        )
      })
      ScrollTrigger.refresh()
    },
    { scope },
  )
}
