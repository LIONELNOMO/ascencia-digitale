import { useId, useRef, useState } from 'react'
import { poles, site, waLink } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReveal } from '../lib/intro'
import { cn } from '../lib/cn'
import { MailIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons'
import CurvedImage from '../components/CurvedImage'
import { Container } from '../components/Kit'

const ERROR = 'text-[#a1302a]'
const field =
  'mt-2 block w-full rounded-2xl border-2 border-marine/20 bg-white px-5 py-4 text-base text-marine placeholder:text-slate/80 transition-colors duration-150 hover:border-marine/40 focus:border-marine focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marine'

function Field({ label, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="font-display font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={cn('mt-2 text-sm font-semibold', ERROR)}>
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  usePageMeta('Contact', `Écrivez à Ascensia Digital sur WhatsApp au ${site.phoneDisplay}, ou par e-mail à ${site.email}.`)
  const page = useRef(null)
  useReveal(page)
  const uid = useId()
  const [values, setValues] = useState({ name: '', activity: '', pole: '', message: '' })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const compose = () => {
    const pole = poles.find((p) => p.slug === values.pole)
    return [
      `Bonjour Ascensia, je m’appelle ${values.name.trim()}.`,
      values.activity.trim() && `Mon activité : ${values.activity.trim()}.`,
      pole ? `Ce qui m’intéresse : ${pole.name}.` : 'Je ne sais pas encore quel pôle me correspond.',
      values.message.trim(),
    ]
      .filter(Boolean)
      .join('\n')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Indiquez votre nom pour que l’on sache à qui l’on répond.'
    if (!values.message.trim()) next.message = 'Dites-nous en une phrase où vous en êtes ou ce que vous cherchez.'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`${uid}-${Object.keys(next)[0]}`)?.focus()
      return
    }
    window.open(waLink(compose()), '_blank', 'noopener,noreferrer')
  }

  const mailHref = `mailto:${site.email}?subject=${encodeURIComponent('Demande depuis le site')}&body=${encodeURIComponent(
    values.name || values.message ? compose() : '',
  )}`

  return (
    <div ref={page}>
      <section className="on-dark relative overflow-hidden text-paper" aria-labelledby="titre">
        <div className="absolute inset-0">
          <CurvedImage name="contact" mobile="contact-m" sizes="100vw" priority className="size-full" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-marine via-marine/60 to-marine/30" />
        <Container className="relative flex min-h-[78dvh] flex-col justify-end pb-14 pt-36">
          <h1 id="titre" data-reveal="lines" className="display text-[clamp(2.4rem,8vw,5.4rem)]">
            Écrivez-nous
          </h1>
          <div data-reveal="up" className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[42ch] text-xl leading-relaxed text-mist">
              Un message suffit. Dites-nous où vous en êtes : on fait le diagnostic, puis on vous oriente vers le pôle qui
              vous aidera.
            </p>
            <a
              href={waLink('Bonjour Ascensia, je voudrais parler de mon business.')}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-teal min-h-16 shrink-0 px-7 text-xl tabular-nums"
            >
              <WhatsAppIcon className="size-7" /> {site.phoneDisplay}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
          <div>
            <h2 data-reveal="lines" className="display text-[clamp(1.8rem,3vw,2.8rem)]">
              Nous joindre
            </h2>
            <ul className="mt-10 grid gap-3">
              <li data-reveal="up">
                <a href={site.phoneHref} className="flex items-center gap-4 rounded-2xl border-2 border-marine/15 px-6 py-5 transition-colors duration-150 hover:border-marine">
                  <PhoneIcon className="size-6 shrink-0" />
                  <span className="flex flex-col">
                    <span className="text-sm text-slate">Téléphone et WhatsApp</span>
                    <span className="font-display text-xl font-bold tabular-nums">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li data-reveal="up">
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border-2 border-marine/15 px-6 py-5 transition-colors duration-150 hover:border-marine">
                  <MailIcon className="size-6 shrink-0" />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm text-slate">E-mail</span>
                    <span className="font-display text-lg font-bold [overflow-wrap:anywhere] sm:text-xl">{site.email}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div data-reveal="up">
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Préparez votre message</h2>
            <p className="mt-4 max-w-[52ch] text-lg text-slate">
              WhatsApp s’ouvre avec votre message déjà écrit : vous n’avez plus qu’à l’envoyer.
            </p>
            <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <Field label="Votre nom" id={`${uid}-name`} error={errors.name}>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={set('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                    className={cn(field, errors.name && 'border-[#a1302a]')}
                  />
                </Field>
                <Field label="Votre activité (facultatif)" id={`${uid}-activity`}>
                  <input
                    id={`${uid}-activity`}
                    name="activity"
                    placeholder="Boutique de cosmétiques, école…"
                    value={values.activity}
                    onChange={set('activity')}
                    className={field}
                  />
                </Field>
              </div>

              <fieldset>
                <legend className="font-display font-bold">Ce qui vous intéresse</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...poles.map((p) => ({ value: p.slug, label: p.short })), { value: '', label: 'Je ne sais pas encore' }].map((o) => (
                    <label
                      key={o.value || 'none'}
                      className={cn(
                        'min-h-11 cursor-pointer rounded-full border-2 px-5 py-2.5 font-display font-semibold transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marine',
                        values.pole === o.value ? 'border-marine bg-marine text-paper' : 'border-marine/20 bg-white hover:border-marine/45',
                      )}
                    >
                      <input type="radio" name="pole" value={o.value} checked={values.pole === o.value} onChange={set('pole')} className="sr-only" />
                      {o.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="Votre message" id={`${uid}-message`} error={errors.message}>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={5}
                  placeholder="Je vends des pagnes sur WhatsApp et je voudrais toucher plus de clientes…"
                  value={values.message}
                  onChange={set('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? `${uid}-message-error` : undefined}
                  className={cn(field, 'resize-y', errors.message && 'border-[#a1302a]')}
                />
              </Field>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <button type="submit" className="pill pill-teal min-h-14 px-7 text-lg">
                  <WhatsAppIcon className="size-6" /> Envoyer sur WhatsApp
                </button>
                <a href={mailHref} className="font-display font-bold underline decoration-turquoise decoration-[3px] underline-offset-[0.3em]">
                  ou par e-mail
                </a>
              </div>
            </form>
          </div>
        </Container>
      </section>
    </div>
  )
}
