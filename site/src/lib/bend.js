// La page se plie quand on fait défiler, sur ordinateur comme sur téléphone.
// Chaque bloc de contenu (titre, paragraphe, carte, image, bouton) est déplacé selon sa place dans l'écran :
// le milieu traîne derrière le mouvement et chaque bloc s'incline selon la pente de la courbe.
// Les grands titres laissent un écho turquoise dans le sens du mouvement.
// Les fonds des sections restent droits ; seuls les contenus bougent. Tout revient en place à l'arrêt.
// Utilise les propriétés CSS `translate` et `rotate`, indépendantes des `transform` posés par GSAP.
import { onScrollVelocity } from './scrollVelocity'

const SELECTOR = 'h1,h2,h3,p,li,dl,form,figure,picture,canvas,.pill,[data-bend],[data-hero-mark],[role="tablist"]'
const LAG = 120 // décalage maximal du centre de l'écran, en px, à pleine vitesse (24 % de la demi-hauteur au plus)
const ECHO = 16 // distance de l'écho turquoise des grands titres, en px, à pleine vitesse

export function startBend(roots) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const visible = new Set()
  const offsets = new WeakMap()
  let targets = []
  let active = false

  const reset = (el) => {
    el.style.translate = ''
    el.style.rotate = ''
    el.style.textShadow = ''
    offsets.delete(el)
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target)
        else {
          visible.delete(e.target)
          reset(e.target)
        }
      }
    },
    { rootMargin: '20% 0px' },
  )

  // On ne garde que les blocs les plus extérieurs (un paragraphe dans une carte suit sa carte).
  const collect = () => {
    io.disconnect()
    visible.clear()
    targets.forEach(reset)
    const all = roots.flatMap((r) => [...r.querySelectorAll(SELECTOR)])
    const set = new Set(all)
    targets = all.filter((el) => {
      if (el.closest('[data-no-bend]')) return false
      for (let p = el.parentElement; p; p = p.parentElement) {
        if (set.has(p)) return false
        if (roots.includes(p)) break
      }
      return true
    })
    targets.forEach((el) => io.observe(el))
  }
  collect()

  let timer = 0
  const mo = new MutationObserver(() => {
    clearTimeout(timer)
    timer = setTimeout(collect, 250)
  })
  roots.forEach((r) => mo.observe(r, { childList: true, subtree: true }))

  const off = onScrollVelocity((v) => {
    if (v === 0) {
      if (active) {
        visible.forEach(reset)
        active = false
      }
      return
    }
    active = true
    const vw = window.innerWidth
    const half = window.innerHeight / 2
    const lag = Math.min(LAG, half * 0.17)
    const a = Math.abs(v)
    // Lecture de toutes les positions d'abord, écriture ensuite : une seule mise en page par image.
    const reads = []
    visible.forEach((el) => {
      const r = el.getBoundingClientRect()
      const center = r.top + r.height / 2 - (offsets.get(el) || 0)
      const x = Math.max(0, Math.min(1, (r.left + r.width / 2) / vw))
      reads.push([el, Math.max(-1.4, Math.min(1.4, (center - half) / half)), x])
    })
    // Courbe en deux sens : le centre de l'écran (en hauteur et en largeur) traîne le plus,
    // et chaque bloc s'incline selon la pente de la courbe à sa place.
    for (const [el, y, x] of reads) {
      const depth = v * lag * (1 - Math.min(1, y * y))
      const arc = 0.35 + 0.65 * Math.sin(Math.PI * x)
      const dy = depth * arc
      const slope = (depth * 0.9 * Math.PI * Math.cos(Math.PI * x)) / vw
      el.style.translate = `0 ${dy.toFixed(2)}px`
      el.style.rotate = `${((Math.atan(slope) * 180) / Math.PI).toFixed(3)}deg`
      if (el.tagName === 'H1' || el.tagName === 'H2') {
        const e = -v * ECHO
        el.style.textShadow = `0 ${e.toFixed(1)}px 0 rgba(17,179,164,${(0.5 * a).toFixed(3)}), 0 ${(e * 2).toFixed(1)}px 0 rgba(17,179,164,${(0.2 * a).toFixed(3)})`
      }
      offsets.set(el, dy)
    }
  })

  return () => {
    off()
    io.disconnect()
    mo.disconnect()
    clearTimeout(timer)
    targets.forEach(reset)
  }
}
