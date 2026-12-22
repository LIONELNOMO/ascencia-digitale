import { Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { gsap, prefersReducedMotion, scrollToTop, ScrollTrigger, startSmoothScroll } from '../lib/motion'
import { startBend } from '../lib/bend'
import { Mark } from './Brand'
import Footer from './Footer'
import Header from './Header'
import Preloader from './Preloader'

// Rideau marine entre deux pages : il couvre avant l'affichage, puis remonte.
function Curtain() {
  const { pathname } = useLocation()
  const ref = useRef(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    scrollToTop()
    if (first.current) {
      first.current = false
      return
    }
    const el = ref.current
    if (prefersReducedMotion()) return
    gsap.set(el, { yPercent: 0, autoAlpha: 1 })
    const tl = gsap.timeline()
    tl.to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.15 })
    tl.set(el, { autoAlpha: 0 })
    ScrollTrigger.refresh()
    return () => tl.kill()
  }, [pathname])

  return (
    <div ref={ref} className="pointer-events-none invisible fixed inset-0 z-[55] grid place-items-center bg-marine" aria-hidden="true">
      <Mark tone="light" className="w-16" />
    </div>
  )
}

export default function Layout() {
  useEffect(() => {
    startSmoothScroll()
    // La page se plie pendant le défilement (contenus de la page et du pied de page).
    return startBend([document.getElementById('contenu'), document.querySelector('footer')].filter(Boolean))
  }, [])

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[70] rounded-full bg-marine px-5 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>
      <Preloader />
      <Curtain />
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-dvh bg-paper" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
