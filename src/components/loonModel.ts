import { Geometry, Mesh, Program, Transform } from 'ogl'
import type { OGLRenderingContext } from 'ogl'

/**
 * Loon (dalgıç kuşu) modeli. Gaga +x yönüne, sırt +y'ye bakar, kanatlar ±z'ye açılır.
 * Gövde, kesit anahtarlarından Catmull-Rom ile yumuşatılarak örülür; kanatlar kavisli
 * (kamburlu) yüzeylerdir. Normaller komşu yüzlerden ortalanır, böylece yüzey köşeli değil
 * yumuşak gölgelenir. Kanatlar iki eklemlidir (kol + el) ve çırpış için pivotlara bağlıdır.
 */

type RGB = [number, number, number]

const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)))
  return t * t * (3 - 2 * t)
}

// Gerçek loon: siyah baş, beyaz benekli siyah sırt, çizgili gerdanlık, beyaz göğüs
const C = {
  head: hex('#1f2a34'),
  bill: hex('#3b4752'),
  back: hex('#222d37'),
  spot: hex('#8b97a1'),
  collar: hex('#b4bdc4'),
  belly: hex('#e4e3dd'),
  eye: hex('#8fe3d6'),
  arm: hex('#4b5762'),
  hand: hex('#26313b'),
  foot: hex('#3b4752'),
}

/** İndeksli yüzey; normaller paylaşılan köşelerde ortalanır (yumuşak gölge). */
class Surface {
  pos: number[] = []
  col: number[] = []
  idx: number[] = []

  vert(x: number, y: number, z: number, c: RGB) {
    this.pos.push(x, y, z)
    this.col.push(c[0], c[1], c[2])
    return this.pos.length / 3 - 1
  }

  /** rows × cols ızgarası; wrap ise sütunlar halka gibi kapanır */
  grid(start: number, rows: number, cols: number, wrap: boolean) {
    const lastCol = wrap ? cols : cols - 1
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < lastCol; c++) {
        const c2 = (c + 1) % cols
        const a = start + r * cols + c
        const b = start + r * cols + c2
        const d = start + (r + 1) * cols + c
        const e = start + (r + 1) * cols + c2
        this.idx.push(a, d, b, b, d, e)
      }
    }
  }

  geometry(gl: OGLRenderingContext) {
    const nor = new Float32Array(this.pos.length)
    const p = this.pos
    for (let i = 0; i < this.idx.length; i += 3) {
      const a = this.idx[i] * 3, b = this.idx[i + 1] * 3, c = this.idx[i + 2] * 3
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2]
      const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2]
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
      for (const k of [a, b, c]) {
        nor[k] += nx; nor[k + 1] += ny; nor[k + 2] += nz
      }
    }
    for (let i = 0; i < nor.length; i += 3) {
      const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1
      nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l
    }
    return new Geometry(gl, {
      position: { size: 3, data: new Float32Array(this.pos) },
      normal: { size: 3, data: nor },
      color: { size: 3, data: new Float32Array(this.col) },
      index: { data: new Uint16Array(this.idx) },
    })
  }
}

// gaga ucundan kuyruk ucuna kesit anahtarları: x, merkez y, yarı genişlik, yarı yükseklik
const KEYS: [number, number, number, number][] = [
  [1.5, 0.03, 0.004, 0.004], // gaga ucu
  [1.22, 0.06, 0.035, 0.035], // gaga kökü
  [1.1, 0.08, 0.088, 0.09], // baş
  [0.97, 0.07, 0.088, 0.092],
  [0.82, 0.025, 0.07, 0.075], // ince boyun, hafif sarkık
  [0.62, 0.0, 0.115, 0.11], // boyun kökü
  [0.36, 0.02, 0.19, 0.155], // göğüs
  [0.06, 0.04, 0.205, 0.165], // sırt kamburu
  [-0.26, 0.02, 0.15, 0.12],
  [-0.52, 0.0, 0.065, 0.048], // kuyruk kökü
  [-0.7, 0.01, 0.004, 0.004], // kuyruk ucu
]

const catmull = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)

function profile(steps: number) {
  const out: [number, number, number, number][] = []
  for (let i = 0; i < KEYS.length - 1; i++) {
    const k0 = KEYS[Math.max(i - 1, 0)], k1 = KEYS[i], k2 = KEYS[i + 1], k3 = KEYS[Math.min(i + 2, KEYS.length - 1)]
    for (let s = 0; s < steps; s++) {
      const t = s / steps
      out.push([0, 1, 2, 3].map((j) => catmull(k0[j], k1[j], k2[j], k3[j], t)) as [number, number, number, number])
    }
  }
  out.push(KEYS[KEYS.length - 1])
  return out
}

function bodyColor(x: number, theta: number): RGB {
  const up = Math.cos(theta) // 1 sırt, -1 karın
  const side = Math.abs(Math.sin(theta))
  if (x > 1.2) return C.bill
  if (x > 0.88) return mix(C.head, C.bill, smooth(1.12, 1.22, x))
  // gerdanlık: boyun yanlarında ince açık çizgiler
  if (x > 0.72) {
    const stripe = side > 0.55 && up > -0.4 && Math.sin(x * 150) > 0.2 ? 1 : 0
    return mix(C.head, C.collar, stripe * smooth(0.72, 0.76, x) * (1 - smooth(0.84, 0.88, x)))
  }
  // sırtta benekler, alta doğru beyaz karın
  const spot = Math.sin(x * 34) * Math.sin(theta * 9) > 0.45 && up > 0.15 ? 1 : 0
  const upper = mix(C.back, C.spot, spot * smooth(0.62, 0.5, x) * smooth(-0.55, -0.4, x))
  return mix(C.belly, upper, smooth(-0.35, 0.2, up))
}

function buildBody(s: Surface) {
  const rings = profile(5)
  const cols = 24
  const start = s.pos.length / 3
  for (const [x, cy, w, h] of rings) {
    for (let c = 0; c < cols; c++) {
      const th = (c / cols) * Math.PI * 2
      const ct = Math.cos(th)
      // karın biraz daha dolgun, sırt biraz daha düz
      const hy = ct > 0 ? h * (0.92 + 0.08 * ct) : h * 1.04
      s.vert(x, cy + hy * ct, w * Math.sin(th), bodyColor(x, th))
    }
  }
  s.grid(start, rings.length, cols, true)
}

function buildEyes(s: Surface) {
  for (const side of [1, -1]) {
    const cx = 1.05, cy = 0.112, cz = side * 0.086, r = 0.012
    const center = s.vert(cx, cy, cz + side * 0.004, C.eye)
    const n = 8
    const first = s.pos.length / 3
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      s.vert(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz, C.eye)
    }
    for (let i = 0; i < n; i++) s.idx.push(center, first + i, first + ((i + 1) % n))
  }
}

function buildFeet(s: Surface) {
  for (const side of [1, -1]) {
    const z = (v: number) => v * side
    const a = s.vert(-0.36, -0.08, z(0.05), C.foot)
    const b = s.vert(-0.36, -0.1, z(0.065), C.foot)
    const c = s.vert(-0.84, -0.06, z(0.07), C.foot)
    const d = s.vert(-0.97, -0.045, z(0.025), C.foot)
    const e = s.vert(-0.97, -0.07, z(0.12), C.foot)
    s.idx.push(a, b, c, c, d, e)
  }
}

/**
 * Kavisli kanat yüzeyi. lead/trail: açıklık boyunca (u: 0 kök → 1 uç) ön ve arka kenarın x'i.
 * Kesit hafif kamburludur (ön kenara yakın yükselir), uçlara doğru incelir.
 */
function buildWingPart(span: number, lead: (u: number) => number, trail: (u: number) => number, color: RGB, edge: RGB, side: 1 | -1) {
  const s = new Surface()
  const rows = 9
  const cols = 5
  for (let r = 0; r < rows; r++) {
    const u = r / (rows - 1)
    const z = u * span * side
    for (let c = 0; c < cols; c++) {
      const v = c / (cols - 1) // 0 ön kenar, 1 arka kenar
      const x = lead(u) + (trail(u) - lead(u)) * v
      const camber = 0.035 * (1 - u * 0.6) * Math.sin(Math.PI * Math.pow(v, 0.7))
      // ön kenar biraz açık, uç tüyler koyu
      s.vert(x, camber - u * u * 0.03, z, mix(edge, color, smooth(0, 0.35, v)))
    }
  }
  s.grid(0, rows, cols, false)
  return s
}

function buildWing(side: 1 | -1) {
  const arm = buildWingPart(
    0.62,
    (u) => 0.16 - 0.04 * u + 0.02 * Math.sin(Math.PI * u),
    (u) => -0.19 + 0.06 * u,
    C.arm,
    mix(C.arm, C.collar, 0.35),
    side,
  )
  // el: uca doğru geriye süpürülen sivri kanat ucu
  const hand = buildWingPart(
    0.8,
    (u) => 0.12 - 0.34 * Math.pow(u, 1.8),
    (u) => -0.13 - 0.09 * u,
    C.hand,
    mix(C.hand, C.arm, 0.6),
    side,
  )
  return { arm, hand }
}

const vertex = /* glsl */ `
attribute vec3 position;
attribute vec3 normal;
attribute vec3 color;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vPos;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vPos = mv.xyz;
  vNormal = normalMatrix * normal;
  vColor = color;
  gl_Position = projectionMatrix * mv;
}
`

const fragment = /* glsl */ `
precision highp float;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vPos;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vPos);
  // iki yüzlü: kameraya bakmayan yüzün normalini çevir
  if (dot(n, v) < 0.0) n = -n;
  vec3 l = normalize(vec3(0.35, 0.9, 0.55));
  // sarmalanmış (wrap) diffuse: ışıktan gölgeye geçiş yumuşak
  float diff = pow(max(dot(n, l) * 0.6 + 0.4, 0.0), 1.6);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 2.5);
  float spec = pow(max(dot(n, normalize(l + v)), 0.0), 40.0) * 0.12;
  vec3 c = vColor * (0.3 + diff * 0.85) + vec3(0.93, 0.92, 0.9) * (rim * 0.28 + spec);
  gl_FragColor = vec4(c, 1.0);
}
`

export type LoonRig = {
  root: Transform
  /** Verilen fazda kanat çırpışını uygular (kol önde, el geriden gelir) */
  flap: (phase: number) => void
}

export function createLoon(gl: OGLRenderingContext): LoonRig {
  const program = new Program(gl, { vertex, fragment, cullFace: false })
  const root = new Transform()

  const body = new Surface()
  buildBody(body)
  buildEyes(body)
  buildFeet(body)
  new Mesh(gl, { geometry: body.geometry(gl), program }).setParent(root)

  const joints = ([1, -1] as const).map((side) => {
    const { arm, hand } = buildWing(side)
    const shoulder = new Transform()
    shoulder.position.set(0.24, 0.13, side * 0.15)
    shoulder.setParent(root)
    new Mesh(gl, { geometry: arm.geometry(gl), program }).setParent(shoulder)
    const wrist = new Transform()
    wrist.position.set(0, -0.005, side * 0.6)
    wrist.setParent(shoulder)
    new Mesh(gl, { geometry: hand.geometry(gl), program }).setParent(wrist)
    return { side, shoulder, wrist }
  })

  const flap = (phase: number) => {
    // kol ana çırpışı yapar, el biraz geriden gelir: kanat kırbaç gibi açılıp kapanır
    const a = 0.1 + 0.85 * Math.sin(phase)
    const h = 0.12 + 0.45 * Math.sin(phase - 0.8)
    for (const j of joints) {
      j.shoulder.rotation.x = -a * j.side
      j.wrist.rotation.x = -h * j.side
      // yukarı vuruşta kanat hafifçe geriye kıvrılır
      j.shoulder.rotation.y = 0.1 * Math.cos(phase) * j.side
    }
  }
  flap(0)
  return { root, flap }
}
