import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion'
import { onIntroDone } from '../../lib/intro'
import { MarkWindow } from '../../components/Brand'
import { imgSet } from '../../components/Img'
import { Container, Sticker, WaPill } from '../../components/Kit'
import { ArrowRight } from '../../components/Icons'

export default function Hero() {
  const root = useRef(null)
  const photo = useRef(null)
  const ville = imgSet('ville')

  useEffect(() => {
    const el = root.current
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.set('[data-hline]', { yPercent: 110 })
      gsap.set('[data-hfade]', { y: 30, autoAlpha: 0 })
      gsap.set('[data-hsticker]', { scale: 0, rotate: -90 })
      gsap.set(photo.current, { scale: 1.35, autoAlpha: 0 })
      gsap.set('.mark-window-teal', { clipPath: 'inset(100% 0 0 0)' })
    }, el)

    const off = onIntroDone(() => {
      ctx.add(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.to(photo.current, { scale: 1.08, autoAlpha: 1, duration: 1.8 }, 0)
        tl.to('.mark-window-teal', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.inOut' }, 0.1)
        tl.to('[data-hline]', { yPercent: 0, duration: 1.2, stagger: 0.08 }, 0.15)
        tl.to('[data-hfade]', { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.55)
        tl.to('[data-hsticker]', { scale: 1, rotate: 0, duration: 1.2, ease: 'back.out(1.6)' }, 0.7)

        // Au défilement : la photo s'approche dans le A, le A monte légèrement.
        gsap.to(photo.current, {
          scale: 1.3,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-mark]', {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    })

    // La photo suit légèrement la souris.
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24
      const y = (e.clientY / window.innerHeight - 0.5) * 24
      gsap.to(photo.current, { x, y, duration: 1.2, ease: 'power3.out' })
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      off()
      window.removeEventListener('pointermove', onMove)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden pb-16 pt-22 sm:pt-28 lg:flex lg:min-h-dvh lg:items-center lg:pb-12" aria-labelledby="titre">
      <Container className="grid items-center gap-7 sm:gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
        <div className="relative order-2 lg:order-1">
          <h1 id="titre" className="display text-[clamp(2.3rem,10.2vw,3.6rem)] lg:text-[clamp(3.2rem,5.3vw,5.8rem)]">
            <span className="split-mask block">
              <span data-hline className="block">
                Vendez plus.
              </span>
            </span>
            <span className="split-mask block">
              <span data-hline className="block">
                Gérez <em className="font-semibold">mieux</em>.
              </span>
            </span>
          </h1>
          <div className="mt-6 grid gap-5 sm:mt-10 sm:gap-6 lg:max-w-[36rem]">
            <p data-hfade className="max-w-[44ch] text-lg leading-relaxed text-slate sm:text-xl">
              Des affiches et des publicités qui attirent des acheteurs. Un logiciel adapté à votre activité, à essayer avant
              de payer. Des formations pour vous et vos employés. Un seul partenaire, qui vous suit sur WhatsApp.
            </p>
            <div data-hfade className="flex flex-wrap items-center gap-3">
              <WaPill id="action-whatsapp" message="Bonjour Ascensia, je voudrais faire monter mon business." size="lg" className="max-xs:w-full">
                Écrire sur WhatsApp
              </WaPill>
              <a href="#activites" className="pill pill-ghost min-h-14 px-6 text-marine">
                Nos activités <ArrowRight className="size-5 rotate-90" />
              </a>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div data-hero-mark className="relative mx-auto w-[64%] sm:w-[52%] md:w-[44%] lg:ml-0 lg:w-[104%]">
            <span data-hsticker className="absolute -left-4 top-[4%] z-10 block sm:-left-8">
              <Sticker text="Essai gratuit · Logiciels · " className="size-20 sm:size-28" />
            </span>
            <MarkWindow>
              <img
                ref={photo}
                src={ville.src}
                srcSet={ville.srcSet}
                sizes="(min-width: 1024px) 45vw, 88vw"
                alt=""
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover"
              />
            </MarkWindow>
          </div>
        </div>
      </Container>
    </section>
  )
}
