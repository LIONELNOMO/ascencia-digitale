import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { launchOffers, poles, profiles, site, waLink } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReveal } from '../lib/intro'
import Ascension3D from '../components/Ascension3D'
import { ArrowRight, ArrowUpRight, WhatsAppIcon } from '../components/Icons'
import CurvedImage from '../components/CurvedImage'
import { Container, Marquee, WaPill } from '../components/Kit'
import PhoneDemo from '../components/PhoneDemo'
import Activities from './home/Activities'
import BigIdea from './home/BigIdea'
import Hero from './home/Hero'
import Journey from './home/Journey'

const trialSteps = [
  { title: 'Vous décrivez vos besoins', text: 'Ce que vous vendez, ce que vous suivez, ce qui vous fait perdre du temps.' },
  { title: 'On vous propose votre logiciel', text: 'Adapté à votre activité : stock, caisse, ventes, finances, ou un autre besoin.' },
  { title: 'Vous l’essayez avant de payer', text: 'Pendant l’essai, on vous accompagne. Avant la fin, on fait le bilan ensemble.' },
  { title: 'On forme vos employés', text: 'Une fois le logiciel prêt, votre équipe apprend à s’en servir, en ligne ou en présentiel.' },
]

const pains = [
  'Vous avez un bon produit, mais personne ne le voit sur TikTok, Facebook ou WhatsApp.',
  'Vos affiches sont faites à la hâte et n’attirent pas d’acheteurs.',
  'Le stock, les ventes et l’argent sont suivis dans un cahier : pertes, ruptures, erreurs de caisse.',
  'Word, Excel ou Sage vous font perdre du temps.',
  'Vous êtes seul, personne pour vous conseiller dans la durée.',
]

export default function Home() {
  usePageMeta(
    '',
    'Visibilité sur les réseaux sociaux, logiciels sur mesure en essai gratuit, masterclass et formations en ligne. Un seul partenaire qui vous suit sur WhatsApp, de l’idée jusqu’aux ventes.',
  )
  const page = useRef(null)
  const ascension = useRef(null)
  useReveal(page)

  return (
    <div ref={page}>
      <Hero />

      <BigIdea />

      {/* Le constat */}
      <section className="py-24 sm:py-32" aria-labelledby="constat">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 id="constat" data-reveal="lines" className="display text-[clamp(2.1rem,4.4vw,3.7rem)]">
              Un bon produit ne suffit pas
            </h2>
            <p data-reveal="up" className="mt-8 max-w-[40ch] text-xl leading-relaxed text-slate">
              Beaucoup d’entrepreneurs restent invisibles et gèrent encore tout à la main. Ascensia s’occupe des deux en même
              temps : être vu, et bien gérer.
            </p>
          </div>
          <ul className="border-t-2 border-marine">
            {pains.map((p, i) => (
              <li key={p} data-reveal="up" data-delay={i * 0.04} className="flex gap-5 border-b-2 border-marine/12 py-5 text-lg leading-snug sm:text-xl">
                <span className="mt-[0.55em] h-[3px] w-5 shrink-0 rounded-full bg-marine" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Activities />

      {/* L'ascension, en relief */}
      <section ref={ascension} className="on-dark relative overflow-hidden bg-marine-deep text-paper" aria-labelledby="ascension">
        <Container className="grid min-h-dvh items-center gap-8 py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative z-10">
            <h2 id="ascension" data-reveal="lines" className="display text-[clamp(2.1rem,4.4vw,3.7rem)]">
              Ascensia, comme ascension
            </h2>
            <p data-reveal="up" className="mt-8 max-w-[42ch] text-xl leading-relaxed text-mist">
              Chaque client doit sentir que son business monte. On vous rend visible, on vous équipe d’outils adaptés, on vous
              forme et on vous relie à une communauté d’acheteurs.
            </p>
            <Link data-reveal="up" to="/a-propos" className="pill pill-ghost mt-10 text-paper">
              Qui sommes-nous <ArrowRight className="size-5" />
            </Link>
          </div>
          <Ascension3D triggerRef={ascension} className="relative aspect-square w-full lg:aspect-auto lg:h-[80vh]" />
        </Container>
      </section>

      <Journey />

      {/* Essai gratuit : le logiciel dans la main */}
      <section className="bg-paper-shade py-24 sm:py-32" aria-labelledby="essai">
        <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
          <div>
            <h2 id="essai" data-reveal="lines" className="display text-[clamp(2.1rem,4.4vw,3.7rem)]">
              Essayez avant de payer
            </h2>
            <p data-reveal="up" className="mt-8 max-w-[46ch] text-xl leading-relaxed text-slate">
              Avant de payer quoi que ce soit, décrivez-nous vos besoins. On vous propose un logiciel adapté à votre activité,
              avec une période d’essai pour voir comment il améliore vos tâches.
            </p>
            <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {trialSteps.map((s, i) => (
                <li key={s.title} data-reveal="up" data-delay={i * 0.06} className="border-t-2 border-marine pt-4">
                  <h3 className="flex items-baseline gap-3 font-display text-lg font-semibold">
                    <span className="text-slate" aria-hidden="true">
                      {i + 1}
                    </span>
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-slate">{s.text}</p>
                </li>
              ))}
            </ol>
            <div data-reveal="up" className="mt-10">
              <WaPill message="Bonjour Ascensia, je voudrais vous décrire mes besoins pour un logiciel adapté à mon activité." size="lg">
                Décrire mes besoins
              </WaPill>
            </div>
          </div>
          <div data-reveal="up">
            <PhoneDemo />
          </div>
        </Container>
      </section>

      {/* Par où commencer */}
      <section className="py-24 sm:py-32" aria-labelledby="commencer">
        <Container>
          <h2 id="commencer" data-reveal="lines" className="display text-[clamp(2.1rem,4.4vw,3.7rem)]">
            Par où commencer ?
          </h2>
          <ul className="mt-14 border-t-2 border-marine">
            {profiles.map((p) => {
              const pole = poles.find((x) => x.slug === p.pole)
              return (
                <li key={p.who} data-reveal="up">
                  <Link
                    to={`/${pole.slug}`}
                    className="group grid gap-3 border-b-2 border-marine/12 py-7 transition-colors duration-300 hover:bg-marine hover:text-paper sm:px-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] md:items-center md:gap-8"
                  >
                    <span className="font-display text-xl font-semibold leading-tight sm:text-2xl">{p.who}</span>
                    <span className="text-slate transition-colors duration-300 group-hover:text-mist">{p.need}</span>
                    <span className="flex items-center gap-3 font-display font-bold">
                      {p.entry}
                      <ArrowUpRight className="size-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-turquoise" />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      {/* Offres de lancement */}
      <section aria-labelledby="offres" className="pb-24 sm:pb-32">
        <Marquee items={['Essai gratuit', 'Masterclass gratuite', 'Affiche offerte']} className="bg-turquoise py-5 text-marine sm:py-7" />
        <Container className="pt-16 sm:pt-20">
          <h2 id="offres" className="sr-only">
            Offres de lancement
          </h2>
          <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
            {launchOffers.map((o, i) => (
              <li key={o.title} data-reveal="up" data-delay={i * 0.08} className="flex flex-col gap-4">
                <h3 className="font-display text-2xl font-semibold leading-tight">{o.title}</h3>
                <p className="text-lg text-slate">{o.text}</p>
                <a
                  href={waLink(o.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 self-start font-display font-bold underline decoration-turquoise decoration-[3px] underline-offset-[0.3em]"
                >
                  <WhatsAppIcon className="size-5" /> Demander sur WhatsApp
                </a>
              </li>
            ))}
          </ul>
          <p data-reveal="up" className="mt-20 max-w-[62ch] border-t-2 border-marine/12 pt-8 text-lg text-slate">
            <strong className="font-display text-marine">Les témoignages de nos clients arriveront ici.</strong> Nous démarrons :
            vous verrez uniquement des résultats réels, en vidéo, jamais d’exemples inventés.
          </p>
        </Container>
      </section>

      {/* Dernier écran : photo plein cadre */}
      <section className="on-dark relative overflow-hidden text-paper" aria-labelledby="ecrire">
        <div className="absolute -inset-y-[10%] inset-x-0" data-parallax="0.2">
          <CurvedImage name="contact" mobile="contact-m" sizes="100vw" className="size-full" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-marine via-marine/60 to-marine/25" />
        <Container className="relative flex min-h-[92dvh] flex-col justify-end pb-14 pt-40 sm:pb-20">
          <h2 id="ecrire" data-reveal="lines" className="display max-w-[16ch] text-[clamp(2.3rem,5.6vw,4.8rem)]">
            Votre business peut monter
          </h2>
          <div data-reveal="up" className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[40ch] text-lg text-mist sm:text-xl">
              Dites-nous où vous en êtes, en un message. On fait le diagnostic et on avance avec vous.
            </p>
            <WaPill message="Bonjour Ascensia, je voudrais faire monter mon business." size="lg" className="shrink-0">
              {site.phoneDisplay}
            </WaPill>
          </div>
        </Container>
      </section>
    </div>
  )
}
