import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { Mark } from '../components/Brand'
import { ArrowRight } from '../components/Icons'
import { Container } from '../components/Kit'

export default function NotFound() {
  usePageMeta('Page introuvable', 'Cette page n’existe pas ou a changé d’adresse.')
  return (
    <section className="on-dark relative flex min-h-dvh items-end overflow-hidden bg-marine pb-16 pt-32 text-paper">
      <Mark tone="mono" className="pointer-events-none absolute right-[-10%] top-[10%] w-[70vw] max-w-[50rem] text-paper/6" />
      <Container className="relative">
        <h1 className="display text-[clamp(2.2rem,6vw,4.4rem)]">Cette page n’existe pas</h1>
        <Link to="/" className="pill pill-teal mt-10 min-h-14 px-7 text-lg">
          Retour à l’accueil <ArrowRight className="size-5" />
        </Link>
      </Container>
    </section>
  )
}
