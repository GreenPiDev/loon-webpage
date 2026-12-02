import { useRef } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import type { Stat } from '../data/site'

const format = (s: Stat, v: number) => {
  const n = s.plain ? String(Math.round(v)) : v.toFixed(s.decimals ?? 0)
  return `${s.prefix ?? ''}${n}${s.suffix ?? ''}`
}

/** Görünür olunca sıfırdan değerine sayan rakam. */
export function Counter({ stat, className }: { stat: Stat; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const from = stat.plain ? Math.round(stat.value * 0.985) : 0
    const state = { v: from }
    el.textContent = format(stat, from)
    gsap.to(state, {
      v: stat.value,
      duration: 2.2,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = format(stat, state.v)
      },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })
  return (
    <span ref={ref} className={className}>
      {format(stat, stat.value)}
    </span>
  )
}
