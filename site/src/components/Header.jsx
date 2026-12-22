import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { poles, site, waLink } from '../content/site'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { cn } from '../lib/cn'
import { Logo, Mark } from './Brand'
import { ArrowUpRight, CloseIcon, MenuIcon, WhatsAppIcon } from './Icons'

const links = [
  ...poles.map((p) => ({ to: `/${p.slug}`, label: p.short })),
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

const HELLO = 'Bonjour Ascensia, je voudrais parler de mon business.'

function Menu({ onClose, closeRef }) {
  const panel = useRef(null)
  useLayoutEffect(() => {
    const el = panel.current
    el.querySelector('a')?.focus()
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'expo.out' })
      gsap.from('[data-menu-item]', { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.05, delay: 0.1 })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={panel}
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="on-dark fixed inset-0 z-40 flex flex-col overflow-y-auto bg-marine px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 text-paper sm:px-8"
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose()
        if (e.key === 'Tab') {
          const all = [closeRef.current, ...panel.current.querySelectorAll('a,button')]
          const i = all.indexOf(document.activeElement)
          if (e.shiftKey && i <= 0) {
            e.preventDefault()
            all[all.length - 1].focus()
          } else if (!e.shiftKey && i === all.length - 1) {
            e.preventDefault()
            all[0].focus()
          }
        }
      }}
    >
      <nav aria-label="Menu principal" className="flex-1">
        <ul>
          {links.map((l) => (
            <li key={l.to} className="overflow-hidden border-b border-paper/12">
              <NavLink
                to={l.to}
                data-menu-item
                className={({ isActive }) =>
                  cn(
                    'display flex items-center justify-between py-3 text-[clamp(1.9rem,6.5vw,3.8rem)] transition-colors duration-150 hover:text-turquoise',
                    isActive && 'text-turquoise',
                  )
                }
              >
                {l.label}
                <ArrowUpRight className="size-[0.45em] shrink-0" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-10 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
        <a href={waLink(HELLO)} target="_blank" rel="noopener noreferrer" className="pill pill-teal px-6 py-4 text-lg">
          <WhatsAppIcon className="size-6" /> {site.phoneDisplay}
        </a>
        <a href={`mailto:${site.email}`} className="font-display font-bold text-mist [overflow-wrap:anywhere] hover:text-paper">
          {site.email}
        </a>
      </div>
    </div>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)
  const buttonRef = useRef(null)

  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
    setHidden(false)
  }

  // La pilule se cache quand on descend, revient quand on remonte.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [open])

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 sm:pt-4',
          hidden && !open && '-translate-y-[130%]',
        )}
      >
        <div
          className={cn(
            'mx-auto flex h-14 max-w-[74rem] items-center justify-between gap-3 rounded-full pl-4 pr-1.5 transition-colors duration-300 sm:h-16 sm:pl-5 sm:pr-2',
            open ? 'bg-marine-deep text-paper' : 'bg-paper text-marine shadow-[0_10px_30px_-14px_rgba(10,31,41,0.45)] ring-1 ring-marine/10',
          )}
        >
          <Link to="/" className="flex shrink-0 items-center" aria-label={`${site.name}, accueil`}>
            <Logo tone={open ? 'light' : 'color'} className="h-8 w-auto sm:h-9" title="" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center">
              {links.slice(0, 5).map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      cn(
                        'whitespace-nowrap rounded-full px-3.5 py-2 font-display text-[0.92rem] font-semibold transition-colors duration-150 hover:bg-marine/8',
                        isActive && 'bg-marine text-paper hover:bg-marine',
                      )
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <a href={waLink(HELLO)} target="_blank" rel="noopener noreferrer" className="pill pill-teal hidden h-11 min-h-0 whitespace-nowrap py-0 sm:inline-flex">
              <WhatsAppIcon className="size-5" /> Écrire sur WhatsApp
            </a>
            <a
              href={waLink(HELLO)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Écrire sur WhatsApp"
              className="grid size-11 place-items-center rounded-full bg-turquoise text-marine sm:hidden"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => (open ? close() : setOpen(true))}
              className={cn(
                'grid size-11 place-items-center rounded-full transition-colors duration-150 xl:hidden',
                open ? 'bg-paper text-marine' : 'bg-marine text-paper hover:bg-marine-deep',
              )}
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                cn(
                  'hidden h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 font-display text-[0.92rem] font-semibold transition-colors duration-150 xl:inline-flex',
                  isActive ? 'bg-marine text-paper' : 'hover:bg-marine/8',
                )
              }
            >
              <Mark className="w-4" /> Contact
            </NavLink>
          </div>
        </div>
      </header>
      {open && <Menu onClose={close} closeRef={buttonRef} />}
    </>
  )
}
