import { onScrollVelocity } from './scrollVelocity'

// Photos vivantes (WebGL).
// Un seul contexte WebGL hors écran dessine chaque photo visible dans son propre <canvas> 2D :
// pas de limite de contextes sur mobile, et seules les photos visibles sont redessinées.
// Pendant le défilement :
//  - la photo se plie selon la vitesse (le centre traîne derrière le mouvement) ;
//  - elle ondule comme une surface liquide ;
//  - ses couleurs se séparent légèrement (rouge et bleu décalés), comme une image en mouvement ;
//  - elle glisse à l'intérieur de son cadre (parallaxe).
// Au survol de la souris (ordinateur), une onde part du curseur.
// Tout revient au calme quand on s'arrête.

const PAD = 0.16 // marge au-dessus et en dessous de la photo pour laisser la place à la courbe
const BEND = 0.1 // courbure maximale, en fraction de la hauteur de la photo
const SEG_X = 32
const SEG_Y = 12

const VERT = `
attribute vec2 aPos;
uniform float uBend;
uniform float uPad;
varying vec2 vUv;
void main() {
  vUv = aPos;
  float y = aPos.y + sin(aPos.x * 3.14159265) * uBend;
  float cy = (uPad + y) / (1.0 + 2.0 * uPad);
  gl_Position = vec4(aPos.x * 2.0 - 1.0, cy * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAG = `
precision mediump float;
uniform sampler2D uTex;
uniform vec2 uScale;
uniform vec2 uOffset;
uniform vec2 uSize;
uniform float uRadius;
uniform float uVel;
uniform float uTime;
uniform float uParallax;
uniform vec2 uMouse;
uniform float uHover;
varying vec2 vUv;

vec4 sampleCover(vec2 uv) {
  return texture2D(uTex, clamp(uv, 0.0, 1.0) * uScale + uOffset);
}

void main() {
  float a = abs(uVel);
  vec2 uv = vUv;

  // Onde liquide qui traverse la photo pendant le défilement.
  uv.x += sin(uv.y * 9.0 + uTime * 5.0) * 0.009 * a;
  uv.y += sin(uv.x * 6.0 - uTime * 4.0) * 0.006 * a;

  // Onde qui part du curseur au survol.
  vec2 ratio = vec2(uSize.x / uSize.y, 1.0);
  vec2 d = (uv - uMouse) * ratio;
  float dist = length(d);
  float ripple = sin(dist * 26.0 - uTime * 6.0) * exp(-dist * 4.0) * 0.016 * uHover;
  uv += normalize(d + 0.0001) / ratio * ripple;

  // Photo légèrement agrandie qui glisse dans son cadre selon sa place à l'écran.
  uv = (uv - 0.5) / 1.08 + 0.5;
  uv.y += uParallax * 0.035;

  // Séparation des couleurs dans le sens du mouvement.
  vec2 shift = vec2(0.0, uVel * 0.007);
  float r = sampleCover(uv + shift).r;
  vec4 g = sampleCover(uv);
  float b = sampleCover(uv - shift).b;

  vec2 p = vUv * uSize;
  vec2 q = min(p, uSize - p);
  float alpha = 1.0;
  if (q.x < uRadius && q.y < uRadius) {
    float k = length(vec2(uRadius) - q);
    alpha = 1.0 - smoothstep(uRadius - 1.0, uRadius, k);
  }
  gl_FragColor = vec4(r, g.g, b, g.a * alpha);
}`

let gl = null
let glCanvas = null
let program = null
const loc = {}
let vertexCount = 0
let failed = false
const items = new Set()
let unsubscribe = null
const start = performance.now()

export function curveSupported() {
  if (typeof window === 'undefined' || failed) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return init()
}

function compile(type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
  return s
}

function init() {
  if (gl) return true
  try {
    glCanvas = document.createElement('canvas')
    gl = glCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: true })
    if (!gl) throw new Error('no webgl')
    program = gl.createProgram()
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('link')
    gl.useProgram(program)

    // Plan subdivisé pour que la courbe soit lisse.
    const v = []
    for (let j = 0; j < SEG_Y; j++) {
      for (let i = 0; i < SEG_X; i++) {
        const x0 = i / SEG_X
        const x1 = (i + 1) / SEG_X
        const y0 = j / SEG_Y
        const y1 = (j + 1) / SEG_Y
        v.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1)
      }
    }
    vertexCount = v.length / 2
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    for (const n of ['uBend', 'uPad', 'uTex', 'uScale', 'uOffset', 'uSize', 'uRadius', 'uVel', 'uTime', 'uParallax', 'uMouse', 'uHover']) {
      loc[n] = gl.getUniformLocation(program, n)
    }
    gl.uniform1f(loc.uPad, PAD)
    gl.uniform1i(loc.uTex, 0)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.clearColor(0, 0, 0, 0)
    return true
  } catch {
    failed = true
    gl = null
    return false
  }
}

function render(item, velocity, time) {
  const { canvas, ctx, tex, img, radius } = item
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const w = item.w
  const h = item.h
  const bw = Math.max(1, Math.round(w * dpr))
  const bh = Math.max(1, Math.round(h * (1 + 2 * PAD) * dpr))
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw
    canvas.height = bh
  }
  if (glCanvas.width < bw || glCanvas.height < bh) {
    glCanvas.width = Math.max(glCanvas.width, bw)
    glCanvas.height = Math.max(glCanvas.height, bh)
  }
  // Recadrage « cover », centré.
  const pa = w / h
  const ia = img.naturalWidth / img.naturalHeight
  let sx = 1
  let sy = 1
  if (ia > pa) sx = pa / ia
  else sy = ia / pa
  gl.viewport(0, 0, bw, bh)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.uniform1f(loc.uBend, -velocity * BEND)
  gl.uniform1f(loc.uVel, velocity)
  gl.uniform1f(loc.uTime, time)
  gl.uniform1f(loc.uParallax, item.parallax)
  gl.uniform2f(loc.uMouse, item.mouse[0], item.mouse[1])
  gl.uniform1f(loc.uHover, item.hover)
  gl.uniform2f(loc.uScale, sx, sy)
  gl.uniform2f(loc.uOffset, (1 - sx) / 2, (1 - sy) / 2)
  gl.uniform2f(loc.uSize, w, h)
  gl.uniform1f(loc.uRadius, radius)
  gl.drawArrays(gl.TRIANGLES, 0, vertexCount)
  ctx.clearRect(0, 0, bw, bh)
  ctx.drawImage(glCanvas, 0, glCanvas.height - bh, bw, bh, 0, 0, bw, bh)
  item.dirty = false
}

function frame(velocity) {
  const time = (performance.now() - start) / 1000
  const vh = window.innerHeight
  for (const item of items) {
    if (!item.visible || !item.tex) continue
    item.hover += (item.hoverTarget - item.hover) * 0.08
    if (item.hover < 0.002) item.hover = 0
    const r = item.wrapper.getBoundingClientRect()
    const parallax = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh))
    const moved = Math.abs(parallax - item.parallax) > 0.0005
    item.parallax = parallax
    // On redessine seulement quand quelque chose bouge : défilement, onde du curseur, ou changement de taille.
    if (item.dirty || velocity !== 0 || item.hover > 0 || moved || item.lastVel !== 0) render(item, velocity, time)
    item.lastVel = velocity
  }
}

function upload(item) {
  const { img } = item
  if (!img.complete || !img.naturalWidth) return false
  const tex = item.tex || gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  item.tex = tex
  item.src = img.currentSrc
  item.dirty = true
  return true
}

// Enregistre une photo : wrapper (taille de la photo), img (source), canvas (rendu).
export function registerCurve({ wrapper, img, canvas, radius = 0, onReady }) {
  if (!curveSupported()) return () => {}
  const item = {
    wrapper,
    img,
    canvas,
    ctx: canvas.getContext('2d'),
    radius,
    tex: null,
    visible: false,
    dirty: true,
    lastVel: 0,
    parallax: 0,
    mouse: [0.5, 0.5],
    hover: 0,
    hoverTarget: 0,
    w: 0,
    h: 0,
  }
  items.add(item)

  const measure = () => {
    item.w = wrapper.clientWidth
    item.h = wrapper.clientHeight
    item.dirty = true
  }
  measure()
  const ro = new ResizeObserver(measure)
  ro.observe(wrapper)
  const io = new IntersectionObserver(
    ([e]) => {
      item.visible = e.isIntersecting
      if (e.isIntersecting) item.dirty = true
    },
    { rootMargin: '25% 0px' },
  )
  io.observe(wrapper)

  // Onde au survol, seulement avec une vraie souris.
  const fine = window.matchMedia('(pointer: fine)').matches
  const onMove = (e) => {
    const r = wrapper.getBoundingClientRect()
    item.mouse = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]
    item.hoverTarget = 1
  }
  const onLeave = () => (item.hoverTarget = 0)
  if (fine) {
    wrapper.addEventListener('pointermove', onMove)
    wrapper.addEventListener('pointerleave', onLeave)
  }

  const ready = () => {
    if (!items.has(item)) return
    if (item.tex && item.src === img.currentSrc) return
    if (upload(item)) onReady?.()
  }
  img.addEventListener('load', ready)
  ready()

  if (!unsubscribe) unsubscribe = onScrollVelocity(frame)

  return () => {
    items.delete(item)
    ro.disconnect()
    io.disconnect()
    img.removeEventListener('load', ready)
    if (fine) {
      wrapper.removeEventListener('pointermove', onMove)
      wrapper.removeEventListener('pointerleave', onLeave)
    }
    if (item.tex) gl.deleteTexture(item.tex)
    if (!items.size && unsubscribe) {
      unsubscribe()
      unsubscribe = null
    }
  }
}

export const CURVE_PAD = PAD
