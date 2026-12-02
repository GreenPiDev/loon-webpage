import Lenis from 'lenis'
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'

const LenisContext = createContext<Lenis | null>(null)

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const instance = new Lenis({
      lerp: reduce ? 1 : 0.085,
      smoothWheel: !reduce,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    })
    // Sayfa yüklenirken en üstten başla (yenilemede eski konum geri gelmesin)
    window.scrollTo(0, 0)
    instance.scrollTo(0, { immediate: true, force: true })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)

/** Lenis her kaydırdığında callback çalıştırır (ilk değer için de bir kez). */
export function useLenisScroll(callback: (lenis: Lenis) => void) {
  const lenis = useLenis()
  const ref = useRef(callback)
  useLayoutEffect(() => {
    ref.current = callback
  })
  useEffect(() => {
    if (!lenis) return
    const handler = () => ref.current(lenis)
    handler()
    const off = lenis.on('scroll', handler)
    window.addEventListener('resize', handler)
    return () => {
      off()
      window.removeEventListener('resize', handler)
    }
  }, [lenis])
}
