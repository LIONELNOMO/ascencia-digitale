import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { poles } from '../../content/site'
import { cn } from '../../lib/cn'
import { prefersReducedMotion, ScrollTrigger } from '../../lib/motion'
import { scrambleTo } from '../../lib/intro'
import { ArtPhoto } from '../../components/Img'
import CurvedImage from '../../components/CurvedImage'
import { Container, WaPill } from '../../components/Kit'
import { ArrowRight, ArrowUpRight } from '../../components/Icons'

// Présentation des pôles comme des projets : la liste à gauche, l'image qui monte à droite, le titre qui se recompose.
export default function Activities() {
  const root = useRef(null)
  const scrambleRef = useRef(null)
  const [active, setActive] = useState(0)
  const pole = poles[active]

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    if (!mq.matches) return
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setActive(Math.min(poles.length - 1, Math.floor(self.progress * poles.length))),
    })
    return () => st.kill()
  }, [])

  useEffect(() => {
    scrambleTo(scrambleRef.current, poles[active].name.toUpperCase(), prefersReducedMotion() ? 0 : 0.6)
  }, [active])

  return (
    <section id="activites" className="on-dark bg-marine text-paper" aria-labelledby="activites-titre">
      {/* Grand écran : section épinglée */}
      <div ref={root} className="relative hidden lg:block" style={{ height: `${poles.length * 85}vh` }}>
        <div className="sticky top-0 flex h-dvh items-center">
          <Container className="grid w-full grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-12 xl:gap-20">
            <div>
              <div className="flex items-baseline justify-between gap-6">
                <h2 id="activites-titre" className="font-display text-lg font-bold text-mist">
                  Nos activités
                </h2>
                <span className="font-display text-sm font-bold tabular-nums text-mist" aria-hidden="true">
                  {active + 1} / {poles.length}
                </span>
              </div>
              <ul className="mt-6 border-t border-paper/15">
                {poles.map((p, i) => (
                  <li key={p.slug} className="border-b border-paper/15">
                    <Link
                      to={`/${p.slug}`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={cn(
                        'display group flex items-center justify-between gap-6 py-3 text-[clamp(2.1rem,3.6vw,3.8rem)] transition-colors duration-300',
                        i === active ? 'text-paper' : 'text-paper/25 hover:text-paper/60',
                      )}
                    >
                      <span>{p.short}</span>
                      <ArrowUpRight
                        className={cn(
                          'size-[0.4em] shrink-0 transition-all duration-300',
                          i === active ? 'translate-x-0 text-turquoise opacity-100' : '-translate-x-4 opacity-0',
                        )}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid max-w-[34rem] gap-5">
                <p ref={scrambleRef} className="font-display text-sm font-bold tracking-wide text-turquoise" aria-hidden="true" />
                <p className="text-xl leading-relaxed text-paper" aria-live="polite">
                  {pole.line}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to={`/${pole.slug}`} className="pill pill-ghost text-paper">
                    Voir le pôle <ArrowRight className="size-5" />
                  </Link>
                  <WaPill message={pole.message}>{pole.cta}</WaPill>
                </div>
              </div>
            </div>
            <div data-bend className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-[2rem]">
              {poles.map((p, i) => (
                <div
                  key={p.slug}
                  className="absolute inset-0 transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ clipPath: i <= active ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)', zIndex: i }}
                >
                  <ArtPhoto
                    name={p.slug}
                    sizes="34rem"
                    className="block size-full"
                    imgClassName={cn('size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]', i === active ? 'scale-100' : 'scale-110')}
                  />
                </div>
              ))}
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile et tablette : cartes empilées */}
      <Container className="py-20 sm:py-28 lg:hidden">
        <h2 className="font-display text-lg font-bold text-mist">Nos activités</h2>
        <ul className="mt-8 grid gap-14 md:grid-cols-2 md:gap-x-8">
          {poles.map((p) => (
            <li key={p.slug}>
              <Link to={`/${p.slug}`} className="group block">
                <CurvedImage name={p.slug} sizes="(min-width: 768px) 45vw, 90vw" radius={26} className="aspect-[4/5]" imgClassName="rounded-[1.6rem]" />
                <h3 className="display mt-6 text-[clamp(1.8rem,7.5vw,2.6rem)] text-paper">{p.short}</h3>
              </Link>
              <p className="mt-4 text-lg text-paper">{p.line}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to={`/${p.slug}`} className="pill pill-ghost text-paper">
                  Voir le pôle <ArrowRight className="size-5" />
                </Link>
                <WaPill message={p.message}>Écrire</WaPill>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
