import { useEffect, useRef, useState } from 'react'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { markIntroDone } from '../lib/intro'
import { Mark } from './Brand'

// Chargement : le « A » se remplit de bas en haut pendant que le compteur monte de 000 à 100,
// puis le A s'envole vers la fenêtre du héros (si la page en a une) et l'écran s'efface.
export default function Preloader() {
  const root = useRef(null)
  const fill = useRef(null)
  const mark = useRef(null)
  const count = useRef(null)
  const caption = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const seen = sessionStorage.getItem('ascensia-seen') === '1'
    const minTime = reduce ? 200 : seen ? 900 : 1900
    lockScroll(true)

    const state = { p: 0 }
    const render = () => {
      const v = Math.round(state.p)
      if (count.current) count.current.textContent = String(v).padStart(3, '0')
      if (fill.current) fill.current.style.clipPath = `inset(${100 - state.p}% 0 0 0)`
    }

    // Progression réelle : polices + images du premier écran, avec une durée minimale.
    const tasks = [document.fonts.ready]
    document.querySelectorAll('img[fetchpriority="high"]').forEach((img) => {
      if (!img.complete) tasks.push(new Promise((r) => img.addEventListener('load', r, { once: true }) || img.addEventListener('error', r, { once: true })))
    })
    let loaded = 0
    const total = tasks.length + 1
    const step = () => {
      loaded += 1
      gsap.to(state, { p: Math.min(92, (loaded / total) * 100), duration: 0.6, ease: 'power2.out', onUpdate: render })
    }
    tasks.forEach((t) => t.then(step))
    const tick = gsap.to(state, { p: 70, duration: minTime / 1000, ease: 'power1.inOut', onUpdate: render })

    let killed = false
    Promise.all([...tasks, new Promise((r) => setTimeout(r, minTime))]).then(() => {
      if (killed) return
      tick.kill()
      sessionStorage.setItem('ascensia-seen', '1')
      const tl = gsap.timeline({
        onComplete: () => {
          lockScroll(false)
          setGone(true)
        },
      })
      tl.to(state, { p: 100, duration: reduce ? 0.1 : 0.5, ease: 'power2.inOut', onUpdate: render })
      tl.to([count.current, caption.current], { yPercent: 120, duration: 0.6, ease: 'expo.in', stagger: 0.04 }, '+=0.1')

      const target = document.querySelector('[data-hero-mark]')
      const from = mark.current.getBoundingClientRect()
      const to = target?.getBoundingClientRect()
      if (target && to && to.width > 0 && to.top < window.innerHeight && !reduce) {
        // Le A rejoint la fenêtre du héros, puis l'écran marine s'efface autour de lui.
        tl.to(
          mark.current,
          {
            x: to.left + to.width / 2 - (from.left + from.width / 2),
            y: to.top + to.height / 2 - (from.top + from.height / 2),
            scale: to.width / from.width,
            duration: 1.1,
            ease: 'expo.inOut',
          },
          '-=0.35',
        )
        tl.to(root.current, { backgroundColor: 'rgba(16,46,61,0)', duration: 0.7, ease: 'power2.out' }, '-=0.55')
        tl.add(() => markIntroDone(), '-=0.5')
        tl.to(mark.current, { autoAlpha: 0, duration: 0.5, ease: 'power1.out' }, '-=0.15')
      } else {
        tl.add(() => markIntroDone(), '-=0.2')
        tl.to(root.current, { yPercent: -100, duration: reduce ? 0.2 : 0.9, ease: 'expo.inOut' }, '-=0.25')
      }
    })

    return () => {
      killed = true
      lockScroll(false)
    }
  }, [])

  if (gone) return null

  return (
    <div ref={root} className="on-dark fixed inset-0 z-[60] overflow-hidden bg-marine text-paper" role="status" aria-live="polite">
      <span className="sr-only">Chargement du site</span>
      <div className="absolute inset-0 grid place-items-center">
        <div ref={mark} className="relative w-[min(46vw,15rem)]">
          <Mark tone="mono" className="block w-full text-paper/12" />
          <div ref={fill} className="absolute inset-0" style={{ clipPath: 'inset(100% 0 0 0)' }}>
            <Mark tone="light" className="block w-full" />
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-5 pb-4 sm:px-8 sm:pb-6">
        <div className="overflow-hidden">
          <span ref={count} className="display block text-[clamp(3.4rem,11vw,8rem)] tabular-nums leading-[0.85]" aria-hidden="true">
            000
          </span>
        </div>
        <div className="overflow-hidden pb-2 text-right">
          <p ref={caption} className="font-display text-sm font-bold text-mist sm:text-base">
            Faites monter
            <br />
            votre business
          </p>
        </div>
      </div>
    </div>
  )
}
