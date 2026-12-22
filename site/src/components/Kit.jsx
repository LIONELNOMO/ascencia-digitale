import { waLink } from '../content/site'
import { cn } from '../lib/cn'
import { Mark } from './Brand'
import { WhatsAppIcon } from './Icons'

export function Container({ className, children }) {
  return <div className={cn('mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12', className)}>{children}</div>
}

export function WaPill({ message, children, className, size = 'md', tone = 'teal', id }) {
  return (
    <a
      id={id}
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('pill', tone === 'teal' ? 'pill-teal' : 'pill-dark', size === 'lg' && 'min-h-14 px-7 text-lg', className)}
    >
      <WhatsAppIcon className={size === 'lg' ? 'size-6' : 'size-5'} />
      {children}
    </a>
  )
}

// Autocollant circulaire : texte qui tourne autour du A.
export function Sticker({ text, className }) {
  const id = 'sticker-path'
  return (
    <div className={cn('relative grid size-28 place-items-center rounded-full bg-turquoise text-marine', className)} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id={id} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <text className="fill-marine font-display text-[11px] font-extrabold uppercase">
          <textPath href={`#${id}`} textLength="272" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Mark tone="mono" className="w-[32%] text-marine" />
    </div>
  )
}

// Bandeau défilant sans fin ; le A du logo sert de séparateur.
export function Marquee({ items, className }) {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="display whitespace-nowrap px-6 text-[clamp(1.5rem,3.4vw,2.8rem)] leading-none sm:px-10">{t}</span>
          <Mark tone="mono" className="w-[clamp(1.1rem,2.2vw,1.8rem)] shrink-0" />
        </span>
      ))}
    </div>
  )
  return (
    <div className={cn('overflow-hidden', className)}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
