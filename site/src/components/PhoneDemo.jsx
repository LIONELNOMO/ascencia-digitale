import { useId, useRef, useState } from 'react'
import { cn } from '../lib/cn'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { Mark } from './Brand'

// Démonstration (données fictives) : un logiciel de gestion sur téléphone, en trois onglets.
const tabs = [
  {
    id: 'stock',
    label: 'Stock',
    title: 'Ce qu’il vous reste',
    rows: [
      ['Riz parfumé 25 kg', '4', true],
      ['Huile végétale 1 L', '36'],
      ['Savon, carton', '18'],
      ['Sucre 1 kg', '9', true],
      ['Lait en poudre 400 g', '27'],
    ],
    foot: ['2 articles à racheter', ''],
  },
  {
    id: 'ventes',
    label: 'Ventes',
    title: 'Vendu aujourd’hui',
    rows: [
      ['08:42 · Huile ×3', '4 500'],
      ['09:15 · Riz 25 kg', '19 000'],
      ['10:03 · Savon ×6', '3 600'],
      ['11:27 · Lait ×2', '5 200'],
      ['12:10 · Sucre ×4', '3 400'],
    ],
    foot: ['Total', '35 700 F'],
  },
  {
    id: 'finances',
    label: 'Finances',
    title: 'Votre semaine',
    rows: [
      ['Recettes', '412 000'],
      ['Achats de stock', '−231 500'],
      ['Loyer et charges', '−45 000'],
      ['Transport', '−12 000'],
    ],
    foot: ['Bénéfice', '123 500 F'],
  },
]

export default function PhoneDemo() {
  const [active, setActive] = useState(0)
  const screen = useRef(null)
  const uid = useId()
  const tab = tabs[active]

  const select = (i) => {
    if (i === active) return
    setActive(i)
    if (!prefersReducedMotion() && screen.current) {
      gsap.fromTo(screen.current, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'expo.out' })
    }
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div role="tablist" aria-label="Écrans du logiciel (exemple)" className="flex rounded-full bg-marine/8 p-1">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            id={`${uid}-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length
                select(n)
                document.getElementById(`${uid}-tab-${tabs[n].id}`)?.focus()
              }
            }}
            className={cn(
              'min-h-11 rounded-full px-5 font-display text-sm font-bold transition-colors duration-150',
              i === active ? 'bg-marine text-paper' : 'text-marine hover:bg-marine/8',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="relative w-[min(19rem,78vw)] rounded-[2.6rem] bg-marine-deep p-2.5 shadow-[0_40px_80px_-40px_rgba(10,31,41,0.7)]">
        <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-marine-deep" />
        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${tab.id}`}
          className="overflow-hidden rounded-[2.1rem] bg-paper"
          style={{ aspectRatio: '9 / 18.5' }}
        >
          <div ref={screen} className="flex h-full flex-col">
            <div className="flex items-center justify-between bg-marine px-5 pb-4 pt-10 text-paper">
              <span className="flex items-center gap-2 font-display text-sm font-bold">
                <Mark tone="light" className="w-4" /> Ma boutique
              </span>
              <span className="rounded-full bg-paper/12 px-2.5 py-0.5 text-xs text-mist">Exemple</span>
            </div>
            <div className="flex-1 px-5 pt-5">
              <p className="font-display text-lg font-extrabold">{tab.title}</p>
              <ul className="mt-3 divide-y divide-marine/10 text-[0.9rem] tabular-nums">
                {tab.rows.map(([a, b, alert]) => (
                  <li key={a} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="truncate">{a}</span>
                    <span className={cn('shrink-0 font-semibold', alert && 'rounded-full bg-turquoise px-2 text-marine')}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="m-3 flex items-center justify-between rounded-2xl bg-marine px-4 py-3 text-paper">
              <span className="text-sm text-mist">{tab.foot[0]}</span>
              <span className="font-display text-lg font-black tabular-nums">{tab.foot[1]}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-slate">Exemple d’écran, données fictives. Montants en francs CFA.</p>
    </div>
  )
}
