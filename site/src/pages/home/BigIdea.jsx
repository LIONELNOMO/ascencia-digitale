import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { onIntroDone } from '../../lib/intro'
import CurvedImage from '../../components/CurvedImage'

const lines = ['Un seul', 'partenaire', 'de l’idée', 'aux ventes']

// Section épinglée : la photo du marché recule pendant que les mots arrivent de chaque côté.
export default function BigIdea() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    let ctx
    const off = onIntroDone(() => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        })
        tl.fromTo('[data-idea-img]', { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)
        gsap.utils.toArray('[data-idea-line]').forEach((line, i) => {
          const dir = i % 2 === 0 ? -1 : 1
          tl.fromTo(
            line,
            { xPercent: 60 * dir, skewX: -18 * dir, autoAlpha: 0 },
            { xPercent: 0, skewX: 0, autoAlpha: 1, ease: 'power3.out', duration: 0.45 },
            0.05 + i * 0.12,
          )
        })
      }, root)
    })
    return () => {
      off()
      ctx?.revert()
    }
  }, [])

  return (
    <section ref={root} className="on-dark relative h-[220vh] bg-marine" aria-labelledby="idee">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div data-idea-img className="absolute inset-0">
          <CurvedImage name="marche" mobile="marche-m" sizes="100vw" className="size-full" />
        </div>
        <div className="absolute inset-0 bg-marine/55" />
        <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
          <h2 id="idee" className="display text-[clamp(2.1rem,8.4vw,6.4rem)] italic leading-[1.02] text-paper">
            {lines.map((l) => (
              <span key={l} data-idea-line className="block">
                {l}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  )
}
