import { gsap, isTouchDevice, prefersReducedMotion } from './gsap'

/**
 * Tek paylaşımlı WebGL bağlamıyla çok sayıda "akışkan ışık" görseli çizer.
 * Her görselin kendi 2B tuvali vardır; sahne ekran dışı WebGL tuvalinde düşük çözünürlükte
 * çizilip 2B tuvale kopyalanır. Böylece tarayıcının WebGL bağlam sınırına takılmadan
 * sayfada istenildiği kadar görsel olabilir. Görünmeyen görseller çizilmez.
 */

type RGB = [number, number, number]

export type VisualView = {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  colors: [RGB, RGB, RGB]
  seed: number
  visible: boolean
  drawn: boolean
}

const vertex = /* glsl */ `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const fragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uSeed;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 1.35 + uSeed * 3.17;
  float t = uTime * 0.045;

  // iç içe bükülmüş gürültü: ipek / su altı ışığı gibi akan katmanlar
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * 1.1));
  float f = fbm(p + 2.8 * r);

  vec3 col = mix(uA, uB, clamp(f * f * 2.2, 0.0, 1.0));
  col = mix(col, uC, clamp(length(q) * 0.85 - 0.25, 0.0, 1.0));
  col = mix(col, uA * 0.35, clamp(r.y * r.y * 1.1, 0.0, 1.0) * 0.55);
  // ipeksi parlak damarlar
  col += smoothstep(0.62, 0.98, f) * 0.28 * uC;

  // yumuşak vinyet
  float v = smoothstep(1.25, 0.15, length((uv - 0.5) * vec2(1.1, 1.3)));
  col *= mix(0.5, 1.0, v);
  gl_FragColor = vec4(col, 1.0);
}
`

// Görseller yumuşak olduğu için düşük çözünürlükte çizmek fark edilmez, çok ucuzdur
const SCALE = 0.5

let gl: WebGLRenderingContext | null = null
let glCanvas: HTMLCanvasElement | null = null
let uniforms: Record<string, WebGLUniformLocation | null> = {}
let failed = false
let running = false
let time = 0
const views = new Set<VisualView>()

function init() {
  if (gl || failed) return gl
  try {
    glCanvas = document.createElement('canvas')
    gl = glCanvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: true })
    if (!gl) throw new Error('no webgl')
    const compile = (type: number, src: string) => {
      const s = gl!.createShader(type)!
      gl!.shaderSource(s, src)
      gl!.compileShader(s)
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) throw new Error(gl!.getShaderInfoLog(s) ?? 'shader')
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertex))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragment))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'position')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const name of ['uRes', 'uTime', 'uSeed', 'uA', 'uB', 'uC']) uniforms[name] = gl.getUniformLocation(prog, name)
  } catch {
    failed = true
    gl = null
  }
  return gl
}

function draw(view: VisualView) {
  if (!gl || !glCanvas) return
  const w = view.canvas.width
  const h = view.canvas.height
  if (!w || !h) return
  if (glCanvas.width < w || glCanvas.height < h) {
    glCanvas.width = Math.max(glCanvas.width, w)
    glCanvas.height = Math.max(glCanvas.height, h)
  }
  gl.viewport(0, 0, w, h)
  gl.uniform2f(uniforms.uRes, w, h)
  gl.uniform1f(uniforms.uTime, time + view.seed * 40)
  gl.uniform1f(uniforms.uSeed, view.seed)
  gl.uniform3fv(uniforms.uA, view.colors[0])
  gl.uniform3fv(uniforms.uB, view.colors[1])
  gl.uniform3fv(uniforms.uC, view.colors[2])
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  // WebGL'in orijini sol alt: çizilen bölge tuvalin alt kısmındadır
  view.ctx.drawImage(glCanvas, 0, glCanvas.height - h, w, h, 0, 0, w, h)
  view.drawn = true
}

const reduce = () => prefersReducedMotion()

function tick(_t: number, dt: number) {
  time += Math.min(dt, 50) / 1000
  for (const v of views) if (v.visible) draw(v)
}

function sync() {
  const needsLoop = !reduce() && [...views].some((v) => v.visible)
  if (needsLoop && !running) {
    gsap.ticker.add(tick)
    running = true
  } else if (!needsLoop && running) {
    gsap.ticker.remove(tick)
    running = false
  }
}

export function sizeView(view: VisualView, cssW: number, cssH: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, isTouchDevice() ? 1.5 : 2)
  const w = Math.max(2, Math.round(cssW * dpr * SCALE))
  const h = Math.max(2, Math.round(cssH * dpr * SCALE))
  if (view.canvas.width === w && view.canvas.height === h) return
  view.canvas.width = w
  view.canvas.height = h
  view.drawn = false
  if (gl) draw(view) // boyut değişince boş kalmasın
}

export function registerView(view: VisualView) {
  if (!init()) return false
  views.add(view)
  return true
}

export function setViewVisible(view: VisualView, visible: boolean) {
  view.visible = visible
  if (visible && (!view.drawn || reduce())) draw(view)
  sync()
}

export function unregisterView(view: VisualView) {
  views.delete(view)
  sync()
}

/** "#rrggbb" ya da hsl tonundan doğrusal 0-1 renk */
export function hslToRgb(h: number, s: number, l: number): RGB {
  s /= 100
  l /= 100
  const k = (n: number) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return [f(0), f(8), f(4)]
}

/** Tek bir tondan uyumlu üç renk: koyu zemin, doygun orta, açık ışık */
export function paletteFromHue(hue: number): [RGB, RGB, RGB] {
  return [hslToRgb(hue, 38, 9), hslToRgb(hue + 8, 72, 42), hslToRgb(hue + 28, 88, 74)]
}
