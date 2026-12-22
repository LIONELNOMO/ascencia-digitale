import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion, ScrollTrigger, SplitText } from './motion'

// Le préchargeur signale la fin du chargement ; les pages lancent leur entrée à ce moment-là.
let ready = false
const listeners = new Set()

export function markIntroDone() {
  ready = true
  listeners.forEach((fn) => fn())
  listeners.clear()
}

export function isIntroDone() {
  return ready
}

export function onIntroDone(fn) {
  if (ready) {
    fn()
    return () => {}
  }
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// Révélations au défilement dans une page :
//  data-reveal="lines" : le texte monte ligne par ligne depuis un masque
//  data-reveal="up"    : l'élément monte et apparaît
//  data-parallax="0.15": l'image glisse plus lentement que la page
export function useReveal(scopeRef, deps = []) {
  const done = useRef(false)
  useEffect(() => {
    const scope = scopeRef.current
    if (!scope || prefersReducedMotion()) return
    let ctx
    let cancelled = false
    const start = () => {
      if (cancelled) return
      ctx = gsap.context(() => {
        // Ce qui est déjà dans le premier écran s'anime tout de suite ; le reste, à l'arrivée dans l'écran.
        const inView = (el) => el.getBoundingClientRect().top < window.innerHeight
        let first = 0
        const trigger = (el, start) => (inView(el) ? { delay: 0.1 + 0.08 * first++ } : { scrollTrigger: { trigger: el, start } })
        scope.querySelectorAll('[data-reveal="lines"]').forEach((el) => {
          const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
          gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08, ...trigger(el, 'top 88%') })
        })
        scope.querySelectorAll('[data-reveal="up"]').forEach((el) => {
          const t = trigger(el, 'top 90%')
          gsap.from(el, {
            y: 48,
            autoAlpha: 0,
            duration: 1,
            ease: 'expo.out',
            ...t,
            delay: (t.delay || 0) + Number(el.dataset.delay || 0),
          })
        })
        scope.querySelectorAll('[data-parallax]').forEach((el) => {
          const amount = Number(el.dataset.parallax || 0.15)
          gsap.fromTo(
            el,
            { yPercent: -amount * 50 },
            {
              yPercent: amount * 50,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      }, scope)
      done.current = true
      ScrollTrigger.refresh()
    }
    const off = onIntroDone(() => document.fonts.ready.then(start))
    return () => {
      cancelled = true
      off()
      ctx?.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

// Texte qui se brouille puis se recompose (présentation des pôles).
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
export function scrambleTo(el, text, duration = 0.7) {
  if (!el) return
  if (prefersReducedMotion()) {
    el.textContent = text
    return
  }
  const state = { p: 0 }
  gsap.killTweensOf(state)
  gsap.to(state, {
    p: 1,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      const reveal = Math.floor(state.p * text.length)
      let out = ''
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        out += i < reveal || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]
      }
      el.textContent = out
    },
    onComplete: () => {
      el.textContent = text
    },
  })
}
