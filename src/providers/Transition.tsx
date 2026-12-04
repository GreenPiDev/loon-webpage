import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Curtain, type CurtainHandle } from '../components/Curtain'
import { Preloader } from '../components/Preloader'
import { ScrollTrigger, nextFrame } from '../lib/gsap'
import { pageLabel } from '../lib/pageLabel'
import { useLenis } from './SmoothScroll'

type TransitionContextValue = {
  /** Perde animasyonuyla gezinir. "/tr#services" gibi hash'li yolları da destekler. */
  go: (to: string) => void
  /** Sayfa görünür mü (preloader/perde kalktı mı). Giriş animasyonları bunu bekler. */
  ready: boolean
}

const TransitionContext = createContext<TransitionContextValue>({ go: () => {}, ready: false })

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const lenis = useLenis()
  const curtain = useRef<CurtainHandle>(null)
  const busy = useRef(false)
  /** navigate() sonrası yeni rotanın ekrana işlendiğini (commit) bildiren çözücü */
  const committed = useRef<(() => void) | null>(null)
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)

  const scrollToHash = useCallback(
    (hash: string, immediate: boolean) => {
      const el = document.getElementById(hash)
      if (!el) return
      if (lenis) lenis.scrollTo(el, { immediate, duration: 1.6, force: true, offset: 0 })
      else el.scrollIntoView()
    },
    [lenis],
  )

  const go = useCallback(
    async (to: string) => {
      const [path, hash] = to.split('#')
      const samePage = !path || path === location.pathname
      if (samePage) {
        lenis?.start()
        requestAnimationFrame(() => {
          if (hash) scrollToHash(hash, false)
          else lenis?.scrollTo(0, { duration: 1.4 })
        })
        return
      }
      if (busy.current) return
      busy.current = true
      lenis?.stop()
      await curtain.current?.cover(pageLabel(to))
      setReady(false)
      navigate(path, { state: { viaCurtain: true } })
      // React Router geçişi düşük öncelikli (startTransition) çizer: yavaş cihazda birkaç kareden uzun sürebilir.
      // Sabit kare beklemek yerine yeni rotanın işlenmesini bekle; yoksa #services henüz yoktur ve kaydırma boşa gider.
      await new Promise<void>((resolve) => {
        committed.current = resolve
        window.setTimeout(resolve, 3000) // güvenlik: işlenme sinyali gelmezse takılı kalma
      })
      committed.current = null
      await nextFrame()
      lenis?.start()
      // Lenis sayfa yüksekliğini 250 ms gecikmeyle günceller ve hedefi bu sınıra kırpar.
      // Önceki sayfa kısaysa (ör. sektör detayı) yeni sayfadaki #services'e ulaşamaz: hemen ölç.
      lenis?.resize()
      lenis?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)
      ScrollTrigger.refresh()
      if (hash) scrollToHash(hash, true)
      const revealing = curtain.current?.reveal()
      window.setTimeout(() => setReady(true), 200)
      await revealing
      busy.current = false
    },
    [lenis, location.pathname, navigate, scrollToHash],
  )

  // Tarayıcı geri/ileri: perdesiz, en üste
  useEffect(() => {
    committed.current?.()
    if ((location.state as { viaCurtain?: boolean } | null)?.viaCurtain) return
    lenis?.scrollTo(0, { immediate: true, force: true })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [location.key]) // eslint-disable-line react-hooks/exhaustive-deps

  // Yükleme sırasında sayfa kaydırılamasın
  useEffect(() => {
    if (!lenis) return
    if (loading) lenis.stop()
    else lenis.start()
  }, [lenis, loading])

  // Preloader bitince kök arkaplan beyazdan çıkabilir (mobilde sistem gezinme çubuğu bu rengi alır, bkz. global.css)
  useEffect(() => {
    if (!loading) document.documentElement.classList.add('is-loaded')
  }, [loading])

  const onLoaded = useCallback(async () => {
    const revealing = curtain.current?.reveal()
    window.setTimeout(() => setReady(true), 300)
    await revealing
    setLoading(false)
  }, [])

  return (
    <TransitionContext.Provider value={{ go, ready }}>
      {children}
      <Curtain ref={curtain} initiallyCovered>
        {loading && <Preloader onDone={onLoaded} />}
      </Curtain>
    </TransitionContext.Provider>
  )
}

export const useTransition = () => useContext(TransitionContext)
