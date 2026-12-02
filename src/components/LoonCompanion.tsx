import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { Camera, Renderer, Transform } from 'ogl'
import { gsap, isTouchDevice, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { useLenis } from '../providers/SmoothScroll'
import { createLoon } from './loonModel'
import './LoonCompanion.css'

const TAU = Math.PI * 2
const clamp = gsap.utils.clamp
const damp = (dt: number, k: number) => 1 - Math.exp(-dt * k)

// Sağa ya da sola uçarken kuş hafifçe kameraya döner (3/4 görünüm)
const YAW_RIGHT = -0.38
const YAW_LEFT = -Math.PI + 0.38

/**
 * Sayfalar boyunca kaydırmaya eşlik eden 3B loon. Tek bir örnek tüm sitede yaşar:
 * sayfa değişince (perdenin altında) ekran dışına alınır, yeni sayfada hero geride kalınca
 * yeniden süzülür. `enabled` kapalıyken (kısa sayfalar) içeri girmez.
 * Sayfa ilerledikçe ekranda aşağı iner, düzensiz ve geniş bir rotada ara sıra karşı tarafa
 * geçer, hiç durmadan sakin sakin kanat çırpar. Yön değiştirirken gövdesiyle döner
 * ve dönüşe yatar. Kaydırma hızlandıkça kanat çırpışı sıklaşır, burun kaydırma yönüne eğilir.
 * Küçük bir tuvalde çizilir; tuval transform ile taşınır, görünmezken çizim durur.
 */
export function LoonCompanion({ enabled = true }: { enabled?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const { pathname } = useLocation()
  const enabledRef = useRef(enabled)
  const resetRef = useRef(false)

  useEffect(() => {
    enabledRef.current = enabled
  }, [enabled])

  // Sayfa değişti: kuşu ekran dışına al (perde ekranı kapalıyken olur, geçiş görünmez)
  useEffect(() => {
    resetRef.current = true
  }, [pathname])

  useGSAP(
    () => {
      const el = root.current
      if (!el || !lenis || prefersReducedMotion()) return

      let renderer: Renderer
      try {
        renderer = new Renderer({
          alpha: true,
          premultipliedAlpha: true,
          antialias: true,
          dpr: Math.min(window.devicePixelRatio || 1, isTouchDevice() ? 1.5 : 2),
        })
      } catch {
        return // WebGL yoksa kuş da yok
      }
      const gl = renderer.gl
      gl.clearColor(0, 0, 0, 0)
      el.appendChild(gl.canvas)

      const camera = new Camera(gl, { fov: 30 })
      camera.position.set(0, 0.9, 6.2)
      camera.lookAt([0, 0, 0])

      const scene = new Transform()
      const loon = createLoon(gl)
      loon.root.setParent(scene)

      const resize = () => {
        renderer.setSize(el.offsetWidth, el.offsetHeight)
        camera.perspective({ aspect: 1 })
      }
      resize()
      const ro = new ResizeObserver(resize)
      ro.observe(el)

      const vw = () => window.innerWidth
      const vh = () => window.innerHeight
      const size = () => el.offsetWidth

      // Başlangıçta sağ üstte, ekran dışında bekler
      let x = vw() + size()
      let y = vh() * 0.12
      let phase = 0
      let speed = 0
      let face = -1
      let yaw = YAW_LEFT
      let roll = 0
      let pitch = 0
      let alpha = 0
      let time = 0
      // sayfanın sonunda sağ alttan çıkıp gitti mi
      let gone = false

      const tick = (_t: number, dtMs: number) => {
        const dt = Math.min(dtMs, 50) / 1000
        time += dt
        const w = vw()
        const h = vh()
        const half = size() / 2
        if (resetRef.current) {
          resetRef.current = false
          x = w + half * 2
          y = h * 0.12
          alpha = 0
          face = -1
          yaw = YAW_LEFT
          gone = false
        }
        const scroll = lenis.scroll
        const p = clamp(0, 1, scroll / Math.max(lenis.limit, 1))
        const v = lenis.velocity

        // Hero geride kalınca içeri süzülür, geri dönülünce çekilir
        const present = enabledRef.current && scroll > h * 0.45
        const margin = Math.max(half * 0.7, w * 0.06)
        const amp = w / 2 - margin
        // Farklı periyotlu dalgaların toplamı: rota tekrar etmez, kuş bir süre bir tarafta
        // oyalanır, sonra karşıya geçer. Kaydırılan mesafeye (ekran yüksekliği cinsinden)
        // bağlıdır; pinli bölümlerin uzunluğu rotayı uzatmaz. Yaklaşık 2-3 ekranda bir geçiş.
        const d = scroll / h
        const wander =
          0.68 * Math.sin((d / 5.2) * TAU + 0.9) + 0.24 * Math.sin((d / 2.3) * TAU + 2.1) + 0.08 * Math.sin(time * 0.11)
        let tx = w / 2 + amp * clamp(-1, 1, wander)

        let ty = h * (0.18 + 0.56 * p + 0.035 * Math.sin((d / 1.7) * TAU + 0.6))
        if (!present) {
          tx = w + half * 2
          ty = h * 0.12
        }
        // Sayfanın sonuna varınca sağ alttan çıkıp gider. Yukarı dönülünce, gideceği tarafa
        // göre sağ ya da sol alt köşenin dışından yeniden içeri süzülür.
        const out = half * 3
        const leaving = present && scroll > lenis.limit - h * 0.4
        if (leaving) {
          tx = w + out
          ty = h + out
        } else if (gone) {
          face = tx < w / 2 ? 1 : -1
          x = face > 0 ? -out : w + out
          y = h + out
          yaw = face > 0 ? YAW_RIGHT : YAW_LEFT
          gone = false
        }
        // Dururken de havada asılı kalmaz, hafifçe salınır
        tx += Math.sin(time * 0.37) * 14 + Math.sin(time * 0.91) * 5
        ty += Math.sin(time * 0.83) * 8 + Math.sin(time * 1.9) * 3

        // Arkadan takip eder gibi gecikmeli izleme
        const px = x
        const f = damp(dt, leaving ? 2 : present ? 1.6 : 1.4)
        x += (tx - x) * f
        y += (ty - y) * f
        const vx = (x - px) / Math.max(dt, 1e-3)
        if (leaving && x > w + half && y > h + half) gone = true

        // Yön: gövdeyle döner, dönerken o yöne yatar
        // küçük kıpırtılarda yön değiştirmez, belirgin bir yöne gidince döner
        if (vx > 70) face = 1
        else if (vx < -70) face = -1
        const prevYaw = yaw
        yaw += ((face > 0 ? YAW_RIGHT : YAW_LEFT) - yaw) * damp(dt, 2.6)
        const yawVel = (yaw - prevYaw) / Math.max(dt, 1e-3)
        roll += (clamp(-0.55, 0.55, -yawVel * 0.3) - roll) * damp(dt, 4)

        // Kaydırma hızı: kanat sıklığı ve burun eğimi
        speed += (Math.min(Math.abs(v), 60) - speed) * damp(dt, 4)
        // sakin bir ritim; hızlı kaydırınca biraz sıklaşır
        phase += dt * (1.15 + speed * 0.025) * TAU
        // giderken burun aşağı, köşeye doğru alçalır
        pitch += (clamp(-0.32, 0.32, -v * 0.014) - (leaving ? 0.25 : 0) - pitch) * damp(dt, 3)

        alpha += ((present ? 1 : 0) - alpha) * damp(dt, 3)
        gsap.set(el, { x: x - half, y: y - half, autoAlpha: alpha })
        if (alpha < 0.01 || gone) return // görünmezken ya da ekran dışındayken çizme

        loon.flap(phase)
        loon.root.rotation.set(roll, yaw, pitch)
        // kanat aşağı vururken gövde hafifçe yükselir
        loon.root.position.y = -Math.cos(phase) * 0.06
        renderer.render({ scene, camera })
      }

      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        ro.disconnect()
        gl.getExtension('WEBGL_lose_context')?.loseContext()
        gl.canvas.remove()
      }
    },
    { dependencies: [lenis], revertOnUpdate: true },
  )

  return <div ref={root} className="loon-companion" aria-hidden="true" />
}
