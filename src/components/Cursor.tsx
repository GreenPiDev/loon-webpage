import { useRef, useState } from 'react'
import { gsap, isTouchDevice, useGSAP } from '../lib/gsap'
import './Cursor.css'

/**
 * Sistem imleci korunur. `data-cursor-label` taşıyan öğelerin (görseller, kartlar) üzerine
 * gelince imleci izleyen beyaz bir daire içinde etiket belirir. Dokunmatikte devre dışı.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  useGSAP(() => {
    const el = root.current
    if (!el || isTouchDevice()) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
    let current: Element | null = null

    const show = (text: string) => {
      setLabel(text)
      gsap.to(el, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' })
    }
    const hide = () => gsap.to(el, { scale: 0, opacity: 0, duration: 0.4, ease: 'power3.out' })

    const move = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      const target = (e.target as Element | null)?.closest?.('[data-cursor-label]') ?? null
      if (target === current) return
      current = target
      if (target) show(target.getAttribute('data-cursor-label') ?? '')
      else hide()
    }
    const leave = () => {
      current = null
      hide()
    }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', leave)
    }
  })

  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <span className="mono">{label}</span>
    </div>
  )
}
