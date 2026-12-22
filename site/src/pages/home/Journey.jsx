import { useEffect, useRef, useState } from 'react'
import { steps } from '../../content/site'
import { cn } from '../../lib/cn'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { onIntroDone } from '../../lib/intro'
import { Container } from '../../components/Kit'

// Le parcours : sur grand écran (et si les animations sont permises), les marches défilent
// à l'horizontale et montent comme un escalier. Sinon, une grille verticale.
export default function Journey() {
  const root = useRef(null)
  const track = useRef(null)
  const [horizontal, setHorizontal] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setHorizontal(mq.matches && !prefersReducedMotion())
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!horizontal) return
    let ctx
    const off = onIntroDone(() => {
      ctx = gsap.context(() => {
        const distance = () => track.current.scrollWidth - window.innerWidth
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        })
        tl.to(track.current, { x: () => -distance(), ease: 'none' }, 0)
        tl.fromTo('[data-climb]', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
      }, root)
    })
    return () => {
      off()
      ctx?.revert()
    }
  }, [horizontal])

  return (
    <section ref={root} className={cn('relative overflow-hidden bg-paper', horizontal && 'h-dvh')} aria-labelledby="parcours">
      <div ref={track} className={cn('flex flex-col', horizontal && 'h-full w-max flex-row items-end')}>
        <Container className={cn('pb-10 pt-24', horizontal && 'mx-0 flex h-full w-[46vw] max-w-none shrink-0 flex-col justify-center py-0 pl-12 pr-16')}>
          <h2 id="parcours" className={cn('display text-[clamp(2.1rem,6vw,3.7rem)]', horizontal && 'text-[clamp(2.2rem,3.4vw,3.6rem)]')}>
            Du premier message aux résultats
          </h2>
          <p className="mt-6 max-w-[38ch] text-lg text-slate">
            Tout passe par WhatsApp. Le suivi est le même dans les quatre pôles. Un nouveau besoin ? On refait le diagnostic.
          </p>
        </Container>

        <ol
          className={cn(
            'relative grid gap-4 px-5 pb-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-5 lg:px-12',
            horizontal && 'flex h-full items-end gap-6 px-0 pb-[10vh] pr-[10vw]',
          )}
        >
          {horizontal && <span data-climb className="absolute bottom-[10vh] left-0 h-1.5 w-full origin-left rounded-full bg-turquoise" aria-hidden="true" />}
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={cn(
                'relative flex min-h-52 flex-col justify-between rounded-[1.6rem] bg-marine p-6 text-paper',
                horizontal && 'h-[calc(40vh+var(--i)*7vh)] w-[clamp(18rem,24vw,24rem)] shrink-0 p-8',
              )}
              style={{ '--i': i }}
            >
              <span className="display text-[clamp(2.6rem,4vw,3.8rem)] leading-none text-turquoise" aria-hidden="true">
                {i + 1}
              </span>
              <div className="mt-10">
                <h3 className="font-display text-xl font-semibold leading-tight">{s.title}</h3>
                <p className="mt-2 text-mist">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
