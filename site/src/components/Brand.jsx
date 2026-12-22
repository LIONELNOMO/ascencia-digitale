import { MARK_NAVY, MARK_TEAL, MARK_VIEWBOX, WORD } from '../brand/paths'

// Le « A » du logo en vecteur. tone : 'color' (marine + turquoise), 'light' (blanc cassé + turquoise), 'mono'.
export function Mark({ className, tone = 'color', title }) {
  const navy = tone === 'light' ? 'var(--color-paper)' : tone === 'mono' ? 'currentColor' : 'var(--color-marine)'
  const teal = tone === 'mono' ? 'currentColor' : 'var(--color-turquoise)'
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })} focusable="false">
      <path d={MARK_NAVY} fill={navy} fillRule="evenodd" />
      <path d={MARK_TEAL} fill={teal} />
    </svg>
  )
}

// Logo complet (A + « Ascensia DIGITAL »).
export function Logo({ className, tone = 'color', title = 'Ascensia Digital' }) {
  const navy = tone === 'light' ? 'var(--color-paper)' : 'var(--color-marine)'
  return (
    <svg viewBox="64 80 2000 540" className={className} {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })} focusable="false">
      <path d={MARK_NAVY} fill={navy} fillRule="evenodd" />
      <path d={MARK_TEAL} fill="var(--color-turquoise)" />
      <path d={WORD} fill={navy} fillRule="evenodd" />
    </svg>
  )
}

// Le « A » comme fenêtre : une photo vue à travers tout le A (masque CSS), le trait turquoise posé par-dessus.
const [VX, VY, VW, VH] = MARK_VIEWBOX.split(' ').map(Number)
export const MARK_RATIO = VW / VH
const maskSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${MARK_VIEWBOX}'><path fill-rule='evenodd' d='${MARK_NAVY}'/><path d='${MARK_TEAL}'/></svg>`
export const MARK_MASK = `url("data:image/svg+xml;utf8,${encodeURIComponent(maskSvg)}")`

export function MarkWindow({ children, className, showTeal = true, tealClassName }) {
  return (
    <div className={className} style={{ aspectRatio: `${VW} / ${VH}`, position: 'relative' }}>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          maskImage: MARK_MASK,
          WebkitMaskImage: MARK_MASK,
          maskSize: '100% 100%',
          WebkitMaskSize: '100% 100%',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
        }}
      >
        {children}
      </div>
      {showTeal && (
        <svg viewBox={MARK_VIEWBOX} className={'pointer-events-none absolute inset-0 size-full ' + (tealClassName ?? '')} aria-hidden="true">
          <path d={MARK_TEAL} fill="var(--color-turquoise)" className="mark-window-teal" />
        </svg>
      )}
    </div>
  )
}

export { VX, VY }

// Mot « ASCENSIA » géant pour le pied de page (le tracé du logo, sans le A).
export function Wordmark({ className }) {
  return (
    <svg viewBox="705 135 1360 285" className={className} aria-hidden="true" focusable="false">
      <path d={WORD} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}
