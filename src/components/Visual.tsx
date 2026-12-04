import { useEffect, useRef, type CSSProperties } from 'react'
import { paletteFromHue, registerView, setViewVisible, sizeView, unregisterView, type VisualView } from '../lib/visualRenderer'
import { prefersReducedMotion } from '../lib/gsap'
import { photoSrcSet, photoUrl, type PhotoId } from '../data/media'
import './Visual.css'

type Props = {
  /** Zemin / yer tutucu rengi (0-360) */
  hue: number
  /** Aynı tonlu yer tutucuları birbirinden ayırır */
  seed?: number
  /** Unsplash fotoğraf kimliği (data/media.ts) */
  photo?: PhotoId
  /** Fotoğraf kırpma oranı (genişlik / yükseklik). Verilmezse orijinal oran. */
  ratio?: number
  /** <img sizes>: görselin ekranda kaplayacağı genişlik */
  sizes?: string
  /** Herhangi bir görsel adresi */
  src?: string
  /** Sessiz, döngülü video. Yalnızca görünürken oynar. */
  video?: string
  /** Video yüklenene kadar gösterilen kare (genelde videonun ilk karesi) */
  poster?: string
  alt?: string
  className?: string
  style?: CSSProperties
  /** Kaydırmaya bağlı paralaks (useParallax). Değer: yüzde. */
  'data-parallax'?: string
}

/**
 * Medya alanı: fotoğraf, video ya da (hiçbiri yoksa) akışkan WebGL gradyanı.
 * Medya yüklenince yumuşakça belirir. İçteki `.visual__media` paralaks için kaydırılabilir.
 */
export function Visual({ hue, seed = 0, photo, ratio, sizes = '100vw', src, video, poster, alt = '', className = '', style, ...rest }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const hasMedia = Boolean(photo || src || video)

  // Yer tutucu gradyan
  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    if (!el || !cv || hasMedia) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const view: VisualView = { canvas: cv, ctx, colors: paletteFromHue(hue), seed: seed * 0.37 + hue / 97, visible: false, drawn: false }
    if (!registerView(view)) {
      el.classList.add('visual--fallback')
      return
    }
    const media = cv.parentElement!
    const ro = new ResizeObserver(() => sizeView(view, media.offsetWidth, media.offsetHeight))
    ro.observe(media)
    sizeView(view, media.offsetWidth, media.offsetHeight)
    const io = new IntersectionObserver(([entry]) => setViewVisible(view, entry.isIntersecting), { rootMargin: '10% 0px' })
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
      unregisterView(view)
    }
  }, [hue, seed, hasMedia])

  // Video yalnızca ekrana yaklaşınca yüklenir, görünürken oynar
  useEffect(() => {
    const el = root.current
    const v = vid.current
    if (!el || !v) return
    const reduce = prefersReducedMotion()
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload !== 'auto') {
            v.preload = 'auto'
            v.load()
          }
          if (!reduce) v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { rootMargin: '25% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [video])

  // Önbellekten gelen görselde load olayı kaçmış olabilir
  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth) img.current.classList.add('is-loaded')
  }, [photo, src])

  const loaded = (e: { currentTarget: HTMLElement }) => e.currentTarget.classList.add('is-loaded')
  const vars = { ...style, '--h': hue } as CSSProperties

  return (
    <div ref={root} className={`visual ${className}`} style={vars} aria-hidden={alt ? undefined : true} {...rest}>
      <div className="visual__media">
        {video ? (
          <video
            ref={vid}
            src={video}
            poster={poster}
            className={poster ? 'is-loaded' : undefined}
            muted
            loop
            playsInline
            preload="none"
            onLoadedData={loaded}
          />
        ) : photo ? (
          <img
            ref={img}
            src={photoUrl(photo, 1400, ratio ? Math.round(1400 / ratio) : undefined)}
            srcSet={photoSrcSet(photo, ratio)}
            sizes={sizes}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={loaded}
          />
        ) : src ? (
          <img ref={img} src={src} alt={alt} loading="lazy" decoding="async" onLoad={loaded} />
        ) : (
          <canvas ref={canvas} />
        )}
      </div>
    </div>
  )
}
