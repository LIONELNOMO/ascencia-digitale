import { useRef } from 'react'
import { reasons } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReveal } from '../lib/intro'
import { MarkWindow } from '../components/Brand'
import { imgSet } from '../components/Img'
import CurvedImage from '../components/CurvedImage'
import { Container, WaPill } from '../components/Kit'

const statements = [
  {
    title: 'Vision',
    text: 'Que chaque entrepreneur, petit commerçant ou PME puisse vendre plus et mieux gérer son activité grâce au numérique, sans avoir besoin d’être un expert.',
  },
  {
    title: 'Mission',
    text: 'Accompagner chaque client de façon personnalisée : le rendre visible, l’équiper d’outils adaptés, le former et le relier à une communauté d’acheteurs.',
  },
  {
    title: 'Promesse',
    text: 'Vous n’achetez pas une affiche ou un logiciel isolé. Vous gagnez un partenaire qui vous suit, sur WhatsApp, jusqu’aux résultats.',
  },
]

export default function About() {
  usePageMeta(
    'À propos',
    'Ascensia Digital fait grandir le business de ses clients, de l’idée jusqu’aux ventes : visibilité, logiciels, masterclass et formations chez un seul partenaire.',
  )
  const page = useRef(null)
  useReveal(page)
  const ville = imgSet('ville')

  return (
    <div ref={page}>
      <section className="pb-20 pt-28 sm:pt-36" aria-labelledby="titre">
        <Container className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div>
            <h1 id="titre" data-reveal="lines" className="display text-[clamp(2.3rem,6vw,5rem)]">
              Ascensia, comme ascension
            </h1>
            <p data-reveal="up" className="mt-10 max-w-[48ch] text-xl leading-relaxed text-slate sm:text-2xl">
              Chaque client doit sentir que son business monte. « Digital » dit où nous travaillons : sur les réseaux, dans vos
              outils, en ligne.
            </p>
            <div data-reveal="up" className="mt-8">
              <WaPill id="action-whatsapp" message="Bonjour Ascensia, je voudrais parler de mon business." size="lg">
                Écrire sur WhatsApp
              </WaPill>
            </div>
          </div>
          <div data-reveal="up" className="mx-auto w-[70%] lg:w-full">
            <MarkWindow>
              <img src={ville.src} srcSet={ville.srcSet} sizes="(min-width: 1024px) 28vw, 70vw" alt="" className="size-full object-cover" />
            </MarkWindow>
          </div>
        </Container>
      </section>

      <section className="relative h-[70dvh] overflow-hidden sm:h-[85dvh]" aria-hidden="true">
        <div data-parallax="0.25" className="absolute -inset-y-[12%] inset-x-0">
          <CurvedImage name="equipe" sizes="100vw" className="size-full" />
        </div>
      </section>

      <section className="py-24 sm:py-32" aria-label="Vision, mission et promesse">
        <Container>
          <ul className="border-t-2 border-marine">
            {statements.map((s) => (
              <li key={s.title} className="grid gap-4 border-b-2 border-marine/12 py-12 md:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)] md:gap-12">
                <h2 data-reveal="up" className="display text-[clamp(1.5rem,2.4vw,2.1rem)]">
                  {s.title}
                </h2>
                <p data-reveal="lines" className="max-w-[34ch] font-display text-[clamp(1.3rem,2.1vw,1.85rem)] font-semibold leading-[1.3]">
                  {s.text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="on-dark bg-marine py-24 text-paper sm:py-32" aria-labelledby="distingue">
        <Container>
          <h2 id="distingue" data-reveal="lines" className="display text-[clamp(2.1rem,4.4vw,3.7rem)]">
            Ce qui nous distingue
          </h2>
          <dl className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {reasons.map((r, i) => (
              <div key={r.title} data-reveal="up" data-delay={i * 0.06} className="border-t-2 border-turquoise pt-6">
                <dt className="font-display text-xl font-semibold">{r.title}</dt>
                <dd className="mt-3 max-w-[46ch] text-lg text-mist">{r.text}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal="up" className="mt-20">
            <WaPill message="Bonjour Ascensia, je voudrais parler de mon business." size="lg">
              Parler de mon business
            </WaPill>
          </div>
        </Container>
      </section>
    </div>
  )
}
