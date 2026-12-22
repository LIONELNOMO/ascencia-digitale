// Le « A » d'Ascensia en relief (three.js), chargé à la demande.
// Il tourne avec le défilement, suit la souris et flotte doucement.
import {
  AmbientLight,
  Box3,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { MARK_NAVY, MARK_TEAL, MARK_VIEWBOX } from '../brand/paths'
import { onScrollVelocity } from '../lib/scrollVelocity'

export function mountAscension(container, { getProgress }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 1.75))
  container.appendChild(renderer.domElement)
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'

  const scene = new Scene()
  const camera = new PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0, 9)

  scene.add(new AmbientLight(0xffffff, 0.55))
  const key = new DirectionalLight(0xffffff, 2.2)
  key.position.set(3, 4, 6)
  scene.add(key)
  const rim = new PointLight(new Color('#11b3a4'), 40, 20)
  rim.position.set(-4, -2, 3)
  scene.add(rim)
  const back = new DirectionalLight(new Color('#b9c9cf'), 1.2)
  back.position.set(-2, 3, -5)
  scene.add(back)

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}"><path fill="#102e3d" fill-rule="evenodd" d="${MARK_NAVY}"/><path fill="#11b3a4" d="${MARK_TEAL}"/></svg>`
  const data = new SVGLoader().parse(svg)
  const navyMat = new MeshPhysicalMaterial({ color: '#f4f3ef', roughness: 0.32, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.15 })
  const tealMat = new MeshPhysicalMaterial({ color: '#11b3a4', roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.1 })

  const logo = new Group()
  data.paths.forEach((path, i) => {
    path.toShapes(true).forEach((shape) => {
      const geo = new ExtrudeGeometry(shape, { depth: 70, bevelEnabled: true, bevelThickness: 8, bevelSize: 6, bevelSegments: 4, curveSegments: 24 })
      logo.add(new Mesh(geo, i === 0 ? navyMat : tealMat))
    })
  })
  // Repère SVG (y vers le bas) → repère 3D, centré et mis à l'échelle.
  logo.scale.set(1, -1, 1)
  const box = new Box3().setFromObject(logo)
  const center = box.getCenter(new Vector3())
  const size = box.getSize(new Vector3())
  const pivot = new Group()
  logo.position.set(-center.x, -center.y, -center.z)
  pivot.add(logo)
  const s = 4.2 / Math.max(size.x, size.y)
  pivot.scale.setScalar(s)
  scene.add(pivot)

  let velocity = 0
  let spin = 0
  const offVelocity = onScrollVelocity((v) => (velocity = v))
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onMove = (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()

  let visible = true
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
  io.observe(container)

  let raf = 0
  const start = performance.now()
  const loop = () => {
    raf = requestAnimationFrame(loop)
    if (!visible) return
    const t = (performance.now() - start) / 1000
    pointer.x += (pointer.tx - pointer.x) * 0.06
    pointer.y += (pointer.ty - pointer.y) * 0.06
    const p = getProgress()
    // Le A tourne sur lui-même quand on glisse, puis revient comme un ressort.
    spin = (spin + velocity * 0.16) * 0.94
    pivot.rotation.y = -0.9 + p * 1.8 + pointer.x * 0.35 + spin
    pivot.rotation.x = 0.12 + pointer.y * 0.2 + Math.sin(t * 0.8) * 0.04 + velocity * 0.3
    pivot.position.y = Math.sin(t * 1.1) * 0.08 - 0.25 + p * 0.5
    renderer.render(scene, camera)
  }
  loop()

  return () => {
    cancelAnimationFrame(raf)
    offVelocity()
    window.removeEventListener('pointermove', onMove)
    ro.disconnect()
    io.disconnect()
    logo.traverse((o) => o.geometry?.dispose())
    navyMat.dispose()
    tealMat.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
