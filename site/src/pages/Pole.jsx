import { useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { poles } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReveal } from '../lib/intro'
import { Mark } from '../components/Brand'
import { ArrowUpRight } from '../components/Icons'
import CurvedImage from '../components/CurvedImage'
import { Container, Marquee, WaPill } from '../components/Kit'
import PhoneDemo from '../components/PhoneDemo'

const big = 'display text-[clamp(2.1rem,4.4vw,3.7rem)]'

function Extra({ pole }) {
  if (pole.slug === 'boost') {
    return (
      <section aria-labelledby="reseaux" className="pb-24 sm:pb-32">
        <Marquee items={['TikTok', 'Facebook', 'Instagram', 'Statuts WhatsApp']} className="border-y-2 border-marine py-5 sm:py-7" />
        <Container className="grid gap-10 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <h2 id="reseaux" data-reveal="lines" className={big}>
            Chaque réseau a son format
          </h2>
          <div data-reveal="up" className="grid content-end gap-6 text-xl leading-relaxed text-slate">
            <p>
              Une affiche pensée pour un statut WhatsApp (1080 × 1920) ne se lit pas comme une publication Facebook
              (1080 × 1350). On prépare chaque visuel pour l’endroit où vos clients vont le voir.
            </p>
            <p className="text-marine">Nos réalisations pour de vrais clients seront publiées ici, avec leur accord.</p>
          </div>
        </Container>
      </section>
    )
  }
  if (pole.slug === 'solutions') {
    return (
      <section aria-labelledby="apercu" className="bg-paper-shade py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
          <div>
            <h2 id="apercu" data-reveal="lines" className={big}>
              Fini le cahier de caisse
            </h2>
            <p data-reveal="up" className="mt-8 max-w-[44ch] text-xl leading-relaxed text-slate">
              Ce que vous avez en stock, ce qui part, ce qu’il faut racheter, ce que vous gagnez. Sur un seul écran, à jour à
              chaque vente.
            </p>
          </div>
          <div data-reveal="up">
            <PhoneDemo />
          </div>
        </Container>
      </section>
    )
  }
  const content =
    pole.slug === 'masterclass'
      ? {
          id: 'gratuite',
          title: 'La première est gratuite',
          text: 'Pour lancer la communauté, la première masterclass ne coûte rien. Venez avec votre business, on s’occupe du reste. Les dates sont annoncées sur WhatsApp.',
          cta: 'Réserver ma place',
          message: pole.message,
        }
      : {
          id: 'equipe',
          title: 'Pour votre équipe',
          text: 'On forme vos employés sur vos propres documents et vos propres outils : vos factures dans Excel, votre comptabilité dans Sage.',
          cta: 'Former mon équipe',
          message: 'Bonjour Ascensia, je voudrais une formation pour mon équipe (Ascensia Académie).',
        }
  return (
    <section aria-labelledby={content.id} className="on-dark relative overflow-hidden bg-marine py-24 text-paper sm:py-32">
      <Mark tone="mono" className="pointer-events-none absolute -bottom-[10%] -right-[8%] w-[60vw] max-w-[44rem] text-paper/5" />
      <Container className="relative grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-20">
        <h2 id={content.id} data-reveal="lines" className={big}>
          {content.title}
        </h2>
        <div data-reveal="up" className="grid gap-8">
          <p className="text-xl leading-relaxed text-mist">{content.text}</p>
          <WaPill message={content.message} size="lg" className="self-start">
            {content.cta}
          </WaPill>
        </div>
      </Container>
    </section>
  )
}

export default function Pole() {
  const { slug } = useParams()
  const index = poles.findIndex((p) => p.slug === slug)
  const pole = poles[index]
  const page = useRef(null)
  usePageMeta(pole?.name, pole ? `${pole.line} ${pole.forWho}` : '')
  useReveal(page, [slug])

  if (!pole) return <Navigate to="/introuvable" replace />

  const next = poles[(index + 1) % poles.length]
  const sequential = pole.slug === 'masterclass'
  const List = sequential ? 'ol' : 'ul'

  return (
    <div ref={page} key={slug}>
      <section className="pb-20 pt-22 sm:pt-28 lg:pb-28" aria-labelledby="titre">
        <Container className="grid items-end gap-6 sm:gap-10  lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div className="order-2 lg:order-1">
            <h1 id="titre" data-reveal="lines" className="display text-[clamp(2.2rem,9.4vw,3.6rem)] lg:text-[clamp(2.8rem,4.4vw,4.6rem)]">
              <span className="block text-[0.42em] text-slate">Ascensia</span>
              {pole.short}
            </h1>
            <p data-reveal="up" className="mt-5 max-w-[38ch] text-lg leading-relaxed sm:mt-8 sm:text-2xl">
              {pole.line}
            </p>
            <div data-reveal="up" className="mt-6 sm:mt-10">
              <WaPill id="action-whatsapp" message={pole.message} size="lg" className="max-xs:w-full">
                {pole.cta}
              </WaPill>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <CurvedImage name={pole.slug} sizes="(min-width: 1024px) 40vw, 92vw" priority radius={28} className="aspect-[5/4] sm:aspect-[16/9] lg:aspect-auto lg:h-[calc(100dvh-8.5rem)]" imgClassName="rounded-[1.75rem]" />
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32" aria-label="Pour qui">
        <Container className="grid gap-12 border-t-2 border-marine pt-12 md:grid-cols-2 md:gap-20">
          <div data-reveal="up">
            <h2 className="font-display text-lg font-bold text-slate">Pour qui</h2>
            <p className="mt-4 font-display text-[clamp(1.25rem,1.9vw,1.7rem)] font-semibold leading-snug">{pole.forWho}</p>
          </div>
          <div data-reveal="up" data-delay="0.08">
            <h2 className="font-display text-lg font-bold text-slate">Ce qui vous freine</h2>
            <p className="mt-4 font-display text-[clamp(1.25rem,1.9vw,1.7rem)] font-semibold leading-snug">{pole.pain}</p>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32" aria-labelledby="services">
        <Container>
          <h2 id="services" data-reveal="lines" className={big}>
            {sequential ? 'Comment ça se passe' : pole.slug === 'academie' ? 'Les formations' : 'Ce qu’on fait pour vous'}
          </h2>
          <List className="mt-14 border-t-2 border-marine">
            {pole.services.map((s, i) => (
              <li
                key={s.title}
                data-reveal="up"
                className="grid gap-3 border-b-2 border-marine/12 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16"
              >
                <h3 className="flex items-baseline gap-5 font-display text-xl font-semibold leading-tight sm:text-2xl">
                  {sequential && (
                    <span className="display text-[2.4em] leading-[0.7] text-marine" aria-hidden="true">
                      {i + 1}
                    </span>
                  )}
                  {s.title}
                </h3>
                <p className="max-w-[48ch] text-lg leading-relaxed text-slate sm:text-xl">{s.text}</p>
              </li>
            ))}
          </List>
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-16">
            <p data-reveal="up" className="max-w-[48ch] text-lg leading-relaxed">
              {pole.honest}
            </p>
            <p data-reveal="up" className="font-display text-xl font-semibold">
              {pole.offer}
            </p>
          </div>
        </Container>
      </section>

      <Extra pole={pole} />

      {/* Pôle suivant, comme le projet suivant d'un studio */}
      <Link to={`/${next.slug}`} className="on-dark group relative block overflow-hidden bg-marine-deep text-paper" aria-label={`Pôle suivant : ${next.name}`}>
        <div className="absolute inset-0 opacity-45 transition-opacity duration-700 group-hover:opacity-70">
          <CurvedImage name={next.slug} sizes="100vw" className="size-full" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-marine-deep via-marine-deep/50 to-transparent" />
        <Container className="relative flex min-h-[70dvh] flex-col justify-end pb-12 pt-32">
          <span className="display flex items-end justify-between gap-6 text-[clamp(2.2rem,8.5vw,3.6rem)] lg:text-[clamp(3rem,5vw,5.2rem)]">
            {next.short}
            <ArrowUpRight className="mb-[0.1em] size-[0.4em] shrink-0 text-turquoise transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" />
          </span>
          <span className="mt-4 max-w-[40ch] text-lg text-mist">Pôle suivant · {next.line}</span>
        </Container>
      </Link>
    </div>
  )
}
