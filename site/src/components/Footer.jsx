import { Link } from 'react-router-dom'
import { poles, site, waLink } from '../content/site'
import { Wordmark } from './Brand'
import { MailIcon, PhoneIcon, WhatsAppIcon } from './Icons'
import { Container } from './Kit'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-marine-deep text-paper">
      <Container className="grid gap-12 pb-10 pt-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:pt-28">
        <p className="max-w-[18ch] font-display text-2xl font-semibold leading-tight sm:text-3xl">{site.slogan}</p>

        <nav aria-label="Pôles">
          <h2 className="font-display text-sm font-bold text-mist">Nos pôles</h2>
          <ul className="mt-4 grid gap-2.5">
            {poles.map((p) => (
              <li key={p.slug}>
                <Link to={`/${p.slug}`} className="hover:text-turquoise">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Ascensia">
          <h2 className="font-display text-sm font-bold text-mist">Ascensia</h2>
          <ul className="mt-4 grid gap-2.5">
            <li>
              <Link to="/a-propos" className="hover:text-turquoise">
                À propos
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-turquoise">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold text-mist">Nous joindre</h2>
          <ul className="mt-4 grid gap-3">
            <li>
              <a
                href={waLink('Bonjour Ascensia, je voudrais parler de mon business.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-turquoise"
              >
                <WhatsAppIcon className="size-5 text-turquoise" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 tabular-nums hover:text-turquoise">
                <PhoneIcon className="size-5 text-turquoise" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 [overflow-wrap:anywhere] hover:text-turquoise">
                <MailIcon className="size-5 shrink-0 text-turquoise" /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="pb-4">
        <Wordmark className="block w-full text-paper" />
        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-paper/12 py-5 text-sm text-mist">
          <span>
            © {year} {site.name}
          </span>
          <span>Photos d’illustration : Pexels</span>
        </div>
      </Container>
    </footer>
  )
}
