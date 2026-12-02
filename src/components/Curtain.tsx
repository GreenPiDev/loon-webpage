import { forwardRef, useImperativeHandle, useRef, type ReactNode } from 'react'
import { gsap } from '../lib/gsap'
import './Curtain.css'

export type CurtainHandle = {
  /** Perde alttan yükselip ekranı kapatır */
  cover: () => Promise<void>
  /** Perde yukarı çekilerek sayfayı açar */
  reveal: () => Promise<void>
}

type Props = { initiallyCovered?: boolean; children?: ReactNode }

/** Beyaz geçiş perdesi. Açılış ekranı (preloader) da bunun içinde gösterilir. */
export const Curtain = forwardRef<CurtainHandle, Props>(function Curtain({ initiallyCovered, children }, ref) {
  const root = useRef<HTMLDivElement>(null)
  const mark = useRef<HTMLDivElement>(null)

  useImperativeHandle(ref, () => ({
    cover: () =>
      new Promise((resolve) => {
        const tl = gsap.timeline({ onComplete: () => resolve() })
        tl.set(root.current, { visibility: 'visible', clipPath: 'inset(100% 0% 0% 0%)' })
          .set(mark.current, { yPercent: 110, opacity: 1 })
          .to(root.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'expo.inOut' })
          .to(mark.current, { yPercent: 0, duration: 0.6, ease: 'expo.out' }, '-=0.35')
      }),
    reveal: () =>
      new Promise((resolve) => {
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(root.current, { visibility: 'hidden' })
            resolve()
          },
        })
        tl.to(mark.current, { yPercent: -110, duration: 0.5, ease: 'expo.in' })
          .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=0.15')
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
