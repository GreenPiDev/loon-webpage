import { forwardRef, useImperativeHandle, useRef, type ReactNode } from 'react'
import { gsap } from '../lib/gsap'
import './Curtain.css'

export type CurtainHandle = {
  /** Perde alttan yükselip ekranı kapatır; label verilirse ortada hedef sayfanın adı yazar */
  cover: (label?: string) => Promise<void>
  /** Perde yukarı çekilerek sayfayı açar */
  reveal: () => Promise<void>
}

type Props = { initiallyCovered?: boolean; children?: ReactNode }

/** Beyaz geçiş perdesi. Açılış ekranı (preloader) da bunun içinde gösterilir. */
export const Curtain = forwardRef<CurtainHandle, Props>(function Curtain({ initiallyCovered, children }, ref) {
  const root = useRef<HTMLDivElement>(null)
  const mark = useRef<HTMLDivElement>(null)

  useImperativeHandle(ref, () => ({
    cover: (label) =>
      new Promise((resolve) => {
        // Yazı perdenin üstünde, perdeyle birlikte kayarak gelir (ayrı animasyonu yok)
        if (label && mark.current) mark.current.textContent = label
        gsap.set(mark.current, { y: 0, yPercent: 0, opacity: 1 })
        gsap
          .timeline({ onComplete: () => resolve() })
          .set(root.current, { visibility: 'visible', clipPath: 'inset(0% 0% 0% 0%)', yPercent: 100 })
          .to(root.current, { yPercent: 0, duration: 0.7, ease: 'power3.inOut' })
      }),
    reveal: () =>
      new Promise((resolve) => {
        gsap
          .timeline({
            onComplete: () => {
              gsap.set(root.current, { visibility: 'hidden' })
              resolve()
            },
          })
          .to(mark.current, { yPercent: -110, duration: 0.4, ease: 'power2.in' })
          .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'power3.inOut' }, '-=0.2')
      }),
  }))

  return (
    <div
      ref={root}
      className="curtain"
      style={initiallyCovered ? { visibility: 'visible', clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      aria-hidden="true"
    >
      <div className="curtain__mark-wrap">
        <div ref={mark} className="curtain__mark">
          LOON<sup>®</sup>
        </div>
      </div>
      {children}
    </div>
  )
})
