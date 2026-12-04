import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'power3.out', duration: 1 })
// ScrollTrigger yenilemede eski kaydırma konumunu hatırlayıp geri yüklemesin
ScrollTrigger.clearScrollMemory('manual')

export { gsap, ScrollTrigger, SplitText, useGSAP }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouchDevice = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

export const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))

/**
 * Kaydırmaya bağlı animasyonların `scrub` değeri. Masaüstünde Lenis kaydırmayı zaten yumuşatır (true = anında).
 * Dokunmatikte kaydırma yereldir ve olaylar kademeli gelir: animasyon 0.6 sn içinde yumuşakça yetişir.
 */
export const scrub: true | number = isTouchDevice() ? 0.6 : true
