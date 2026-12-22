// Vitesse de défilement lissée, partagée par les effets (photos incurvées, page qui se plie).
// Valeur entre -1 et 1 : positive quand on descend, 0 à l'arrêt.
let velocity = 0
let lastY = 0
let raf = 0
const subscribers = new Set()

function loop() {
  raf = requestAnimationFrame(loop)
  const y = window.scrollY
  const dy = y - lastY
  lastY = y
  // Réagit vite quand le doigt accélère, relâche plus lentement : un effet élastique qu'on sent.
  const target = Math.max(-1, Math.min(1, dy / 28))
  const k = Math.abs(target) > Math.abs(velocity) ? 0.28 : 0.075
  velocity += (target - velocity) * k
  if (Math.abs(velocity) < 0.0005) velocity = 0
  subscribers.forEach((fn) => fn(velocity))
}

export function onScrollVelocity(fn) {
  subscribers.add(fn)
  if (!raf) {
    lastY = window.scrollY
    raf = requestAnimationFrame(loop)
  }
  return () => {
    subscribers.delete(fn)
    if (!subscribers.size && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
}
