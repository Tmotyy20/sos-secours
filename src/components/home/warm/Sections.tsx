import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

import { ContactForm } from '@/components/forms/ContactForm'
import { formatPercent, formatScore } from '@/lib/format'
import type { SessionWithSeats } from '@/lib/queries'
import type { RatingStats } from '@/lib/ratings'
import { LEGAL_LINKS, SITE } from '@/lib/site'
import type { Course } from '@/payload-types'

import { Arch, Circles, Defibrillator, Hands, HeartPulse, Helmet, Memo, Sun } from './Illustrations'
import { CountUp } from './CountUp'
import { ScrollWords } from './ScrollWords'

/*
 * Home page, design test from design.md (« Calme, Clarté & Transmission Humaine »),
 * composition inspired by casamomo.at: full-screen wordmark, large staggered statements,
 * alternating dark / linen / terracotta blocks, pill navigation and chips.
 */

const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
)

/** Splits a word into letters, each with its index (--i) for staggered animations. */
const Letters = ({ text, className, delay = 0 }: { text: string; className: string; delay?: number }) => (
  <>
    {[...text].map((ch, i) => (
      <span key={i} className={className} style={{ '--i': i, '--d': `${delay}ms` } as CSSProperties}>
        {ch === ' ' ? '\u00a0' : ch}
      </span>
    ))}
  </>
)

const Chip = ({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] leading-none tracking-tight ${
      tone === 'dark' ? 'bg-(--w-linen)/10 text-(--w-linen)/85' : 'bg-(--w-dark)/[0.07] text-(--w-dark)/80'
    }`}
  >
    {children}
  </span>
)

const NumberTag = ({ n, label, tone = 'light' }: { n: number; label: string; tone?: 'dark' | 'light' }) => (
  <p className="flex items-center gap-2 text-xs">
    <span className={`flex size-5 items-center justify-center rounded-[4px] font-mono text-[10px] ${tone === 'light' ? 'bg-(--w-linen)/20' : 'bg-(--w-dark)/10'}`}>{n}</span>
    <span className={`rounded-full px-2 py-0.5 ${tone === 'light' ? 'bg-(--w-linen)/20' : 'bg-(--w-dark)/10'}`}>{label}</span>
  </p>
)

const pillButton = (tone: 'linen' | 'accent' | 'outline') =>
  `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 ${
    tone === 'linen'
      ? 'bg-(--w-linen) text-(--w-dark) hover:bg-white'
      : tone === 'accent'
        ? 'bg-(--w-accent) text-(--w-linen) hover:bg-[#9e3125]'
        : 'border border-current hover:bg-(--w-linen) hover:text-(--w-dark)'
  }`

/* ------------------------------------------------------------------ Header */
const NAV = [
  { href: '#formations', label: 'Formations' },
  { href: '/sur-mesure', label: 'Entreprises' },
  { href: '#equipe', label: 'L’équipe' },
  { href: '#avis', label: 'Avis' },
  { href: '#contact', label: 'Contact' },
]

export function WarmHeader() {
  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0">
      <Container className="flex items-center justify-between pt-4">
        <Link href="/" aria-label="SOS-Secours, accueil" className="pointer-events-auto rounded-full bg-(--w-dark)/75 px-4 py-2 font-serif text-[17px] whitespace-nowrap tracking-[0.04em] text-(--w-linen) backdrop-blur-md">
          SOS-Secours
        </Link>
        <nav aria-label="Navigation principale" className="pointer-events-auto flex items-center gap-1.5">
          <ul className="hidden items-center rounded-full bg-(--w-dark)/75 p-1 text-[13px] text-(--w-linen) backdrop-blur-md md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block rounded-full px-3.5 py-1.5 transition-colors hover:bg-(--w-linen)/15">{n.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="#sessions" className="rounded-full bg-(--w-linen) px-4 py-2 text-[13px] font-medium whitespace-nowrap text-(--w-dark) shadow-sm transition-colors hover:bg-white">
            Réserver<span className="max-sm:hidden"> une session</span> <span aria-hidden>↗</span>
          </Link>
          <details className="group relative md:hidden">
            <summary className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full bg-(--w-dark)/75 text-(--w-linen) backdrop-blur-md [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <span className="block h-px w-4 bg-current shadow-[0_5px_0_currentColor,0_-5px_0_currentColor] group-open:shadow-none" />
            </summary>
            <ul className="absolute right-0 mt-2 w-48 rounded-2xl bg-(--w-dark)/95 p-2 text-sm text-(--w-linen) backdrop-blur-md">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="block rounded-xl px-3 py-2.5 hover:bg-(--w-linen)/10">{n.label}</Link></li>
              ))}
            </ul>
          </details>
        </nav>
      </Container>
    </header>
  )
}

/* ------------------------------------------------------------------ 1. Hero */
export function WarmHero() {
  return (
    <section data-fx="hero" className="sticky top-0 z-0 flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-(--w-dark) text-(--w-linen)">
      {/* Warm light, as if through a window: stands in for the photo or film to come */}
      <div aria-hidden className="fx-hero-bg absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 70% at 68% 32%, rgba(232,186,140,0.34), transparent 62%), radial-gradient(40% 50% at 20% 85%, rgba(184,58,45,0.22), transparent 70%), linear-gradient(180deg, #2a2520 0%, #1c1b19 75%)',
          }}
        />
        <Arch className="absolute top-[10%] left-1/2 h-[78%] -translate-x-[10%] text-(--w-linen)/12" />
      </div>
      <p className="absolute right-5 bottom-5 hidden font-mono text-[10px] tracking-[0.14em] text-(--w-linen)/40 uppercase lg:block">Film à venir · petit groupe en pratique, salle lumineuse</p>

      <Container className="fx-hero-content relative flex flex-1 flex-col pt-28 pb-8 sm:pt-32 lg:pb-10">
        <p aria-hidden className="fx-hero-top overflow-hidden pb-[0.06em] font-serif text-[clamp(5rem,19vw,15rem)] leading-[0.85] tracking-[-0.03em] [font-variation-settings:'SOFT'_100,'WONK'_1]">
          <Letters text="SOS" className="fx-letter" />
        </p>
        <div className="flex-1" />
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="fx-hero-bottom lg:order-2 lg:col-span-8 lg:text-right">
            <p aria-hidden className="overflow-hidden pb-[0.06em] font-serif text-[clamp(3.6rem,15.5vw,15rem)] leading-[0.85] tracking-[-0.03em] [font-variation-settings:'SOFT'_100,'WONK'_1]">
              <Letters text="Secours" className="fx-letter" delay={220} />
            </p>
          </div>
          <div className="reveal lg:order-1 lg:col-span-4" style={{ animationDelay: '750ms' }}>
            <h1 className="max-w-md font-sans text-[clamp(1.35rem,1.1rem+0.9vw,1.85rem)] leading-[1.2] font-normal tracking-[-0.01em]">
              Apprendre les gestes qui sauvent, avec calme et assurance.
            </h1>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="#sessions" className={pillButton('linen')}>Voir les prochaines dates <span aria-hidden>↗</span></Link>
              <Link href="#formations" className={pillButton('outline')}>Les formations</Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ 2. Manifesto */
export function Manifesto() {
  return (
    <section className="fx-layer bg-(--w-dark) py-28 text-(--w-linen) sm:py-40">
      <Container>
        <ScrollWords
          className="font-sans text-[clamp(2.1rem,1.2rem+4.4vw,5.6rem)] leading-[1.06] tracking-[-0.035em] [--stagger:0] md:[--stagger:5vw]"
          lines={['Entre la rigueur du geste', 'et la douceur de l’accueil,', 'un lieu où l’on apprend', 'à agir, à respirer,', 'à garder son calme.']}
        />
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ 2b. Zoom scene */
export function ZoomScene() {
  return (
    <section data-fx="sticky" className="fx-layer h-[230vh] bg-(--w-dark)">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="fx-zoom-frame relative h-full w-full overflow-hidden bg-[#3a2a22] will-change-transform">
          <div aria-hidden className="fx-zoom-inner absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(55% 65% at 70% 30%, rgba(247,214,170,0.75), transparent 65%), radial-gradient(50% 60% at 15% 90%, rgba(184,58,45,0.55), transparent 70%), linear-gradient(160deg, #6b4a36 0%, #3a2a22 60%, #241c17 100%)',
              }}
            />
            <Arch className="absolute top-[6%] left-[54%] h-[92%] text-(--w-linen)/25" />
            <HeartPulse className="absolute bottom-[14%] left-[12%] w-[18%] max-w-56 text-(--w-linen)/55" />
          </div>
          <div className="fx-zoom-text absolute inset-x-0 bottom-0 p-6 text-(--w-linen) sm:p-10">
            <p className="max-w-3xl font-sans text-[clamp(2rem,1.2rem+3.6vw,4.6rem)] leading-[1.02] tracking-[-0.04em]">Une salle lumineuse, un petit groupe, du temps pour bien faire.</p>
          </div>
          <div className="fx-zoom-tags absolute top-24 right-5 flex gap-1.5 sm:right-10">
            <span className="rounded-full bg-black/35 px-3 py-1.5 text-xs text-(--w-linen) backdrop-blur">Salle de Trappes</span>
            <span className="rounded-full bg-black/35 px-3 py-1.5 text-xs text-(--w-linen) backdrop-blur">Mise en situation</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ 3. Courses + next sessions */
type Sheet = {
  title: string
  short: string
  href: string
  benefit: string
  chips: string[]
  Icon: (p: { className?: string }) => ReactNode
  panel: string
}

const SHEETS: Sheet[] = [
  {
    title: 'Premiers Secours Citoyen',
    short: 'PSC',
    href: '/formations/psc1-prevention-et-secours-civiques',
    benefit: 'Savoir protéger, alerter et agir face à un malaise, une hémorragie ou un arrêt cardiaque, à la maison comme dans la rue.',
    chips: ['7 h', 'Tout public', 'Certificat PSC1', 'Inter'],
    Icon: HeartPulse,
    panel: 'bg-(--w-accent) text-(--w-linen)',
  },
  {
    title: 'Sauveteur Secouriste du Travail',
    short: 'SST · initial & MAC',
    href: '/formations/sst-sauveteur-secouriste-du-travail',
    benefit: 'Devenir le premier maillon des secours dans votre entreprise, et un acteur de la prévention au quotidien.',
    chips: ['14 h · MAC 7 h', '4 à 10 pers.', 'Certificat SST', 'Intra · Inter'],
    Icon: Helmet,
    panel: 'bg-(--w-sand) text-(--w-dark)',
  },
  {
    title: 'Gestes Qui Sauvent',
    short: 'GQS',
    href: '/formations/gestes-qui-sauvent',
    benefit: 'Deux heures pour savoir alerter, masser, défibriller et arrêter une hémorragie. Une première marche, sans pression.',
    chips: ['2 h', 'Tout public', 'Attestation', 'Intra'],
    Icon: Hands,
    panel: 'bg-(--w-sage) text-(--w-linen)',
  },
  {
    title: 'Défibrillateur & urgences pédiatriques',
    short: 'DAE · Pédiatrie',
    href: '/formations',
    benefit: 'Utiliser un défibrillateur sans hésiter, et réagir avec justesse face aux urgences des tout-petits.',
    chips: ['3 h', 'Parents, crèches, écoles', 'Attestation', 'Intra · Inter'],
    Icon: Defibrillator,
    panel: 'bg-[#2c2925] text-(--w-linen)',
  },
]

const shortDate = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: 'short' }).replace(/\./g, '')

function CourseCard({ sheet: s }: { sheet: Sheet }) {
  return (
    <li data-fx="enter" className="fx-card">
      <Link href={s.href} className="group block">
        <div className={`relative aspect-[4/3] overflow-hidden rounded-[6px] ${s.panel}`}>
          <div className="fx-card-media absolute inset-0 flex items-center justify-center">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_70%_at_70%_20%,rgba(255,255,255,0.14),transparent_70%)]" />
            <s.Icon className="fx-card-icon relative w-[38%] transition-transform duration-700 ease-out group-hover:scale-110" />
          </div>
          <span className="absolute top-4 left-4 rounded-full bg-black/15 px-2.5 py-1 font-mono text-[11px]">{s.short}</span>
          <span aria-hidden className="absolute right-4 bottom-4 flex size-10 translate-y-3 items-center justify-center rounded-full bg-(--w-linen) text-(--w-dark) opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">↗</span>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="font-sans text-[1.35rem] leading-tight font-normal tracking-[-0.01em]">
            <span className="underline-offset-[6px] group-hover:underline">{s.title}</span>
          </h3>
          <div className="flex flex-wrap gap-1.5 sm:max-w-[58%] sm:justify-end">
            {s.chips.map((c) => <Chip key={c}>{c}</Chip>)}
          </div>
        </div>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-(--w-linen)/65">{s.benefit}</p>
      </Link>
    </li>
  )
}

export function Courses({ sessions }: { sessions: SessionWithSeats[] }) {
  return (
    <section id="formations" className="fx-layer overflow-x-clip scroll-mt-20 bg-(--w-dark) pb-28 text-(--w-linen) sm:pb-40">
      <Container>
        <div className="flex flex-col gap-6 border-t border-(--w-linen)/15 pt-10 md:flex-row md:items-end md:justify-between">
          <h2 className="fx-reveal font-sans text-[clamp(3rem,1.8rem+5vw,6.5rem)] leading-[0.95] font-normal tracking-[-0.045em]">Formations</h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-(--w-linen)/65">Des parcours courts et concrets. Durée, public, certification et format : tout est dit avant de réserver.</p>
        </div>

        <div className="mt-14 grid gap-y-16 md:grid-cols-2 md:gap-x-6 lg:gap-x-8">
          {[SHEETS.filter((_, i) => i % 2 === 0), SHEETS.filter((_, i) => i % 2 === 1)].map((col, c) => (
            <ul key={c} data-fx={c === 1 ? 'view' : undefined} className={`space-y-16 md:space-y-24 ${c === 1 ? 'fx-col-fast md:pt-40' : ''}`}>
              {col.map((s) => <CourseCard key={s.title} sheet={s} />)}
            </ul>
          ))}
        </div>

        {/* Next dates: direct access */}
        <div id="sessions" className="fx-reveal mt-28 scroll-mt-24 rounded-[6px] bg-(--w-linen)/[0.05] p-5 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-sans text-[1.7rem] font-normal tracking-[-0.02em]">Prochaines dates</h3>
            <p className="font-mono text-[11px] text-(--w-linen)/50">Sessions inter-entreprises · Trappes (78)</p>
          </div>
          <ul className="mt-6 divide-y divide-(--w-linen)/10 border-y border-(--w-linen)/10">
            {sessions.map((s) => {
              const course = typeof s.course === 'object' ? (s.course as Course) : null
              if (!course) return null
              return (
                <li key={s.id}>
                  <Link href={`/formations/${course.slug}/inscription?session=${s.id}`} className="group grid grid-cols-[6.5rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[9rem_1fr_auto_auto]">
                    <span className="font-mono text-[13px] text-(--w-linen)/80">{shortDate(s.startDate)}</span>
                    <span className="text-[15px] group-hover:text-white">{course.shortTitle || course.title}</span>
                    <span className="hidden sm:block"><Chip>{course.durationHours} h</Chip></span>
                    <span className={`font-mono text-[11px] whitespace-nowrap ${s.seatsLeft <= 2 ? 'text-[#f0a493]' : 'text-[#a9c7b5]'}`}>
                      {s.seatsLeft} {s.seatsLeft > 1 ? 'places' : 'place'} <span aria-hidden className="ml-1 text-(--w-linen)/60 group-hover:text-(--w-linen)">↗</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/formations" className={pillButton('linen')}>Tout le catalogue <span aria-hidden>↗</span></Link>
            <Link href="/devis" className={pillButton('outline')}>Organiser une session dans mon entreprise</Link>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ 4. Statement */
const float = (x: string, y: string, r: string, s0 = 0.3) => ({ '--x': x, '--y': y, '--r': r, '--s0': s0 }) as CSSProperties

export function Statement() {
  return (
    <section data-fx="sticky" className="fx-layer h-[210vh] bg-(--w-dark) text-(--w-linen)">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <Arch aria-hidden className="fx-float absolute top-1/2 left-1/2 h-[70%] -translate-x-1/2 -translate-y-1/2 text-(--w-linen)/10" />
        <div className="fx-float absolute top-[14%] left-[8%] w-20 sm:w-32" style={float('-30vw', '-20vh', '-40deg', 0.2)}>
          <HeartPulse className="warm-float w-full text-(--w-accent)" />
        </div>
        <div className="fx-float absolute right-[9%] bottom-[13%] w-20 sm:w-32" style={float('30vw', '25vh', '35deg', 0.25)}>
          <Hands className="warm-float w-full text-[#a9c7b5] [animation-delay:-3s]" />
        </div>
        <div className="fx-float absolute top-[16%] right-[20%] hidden w-20 md:block" style={float('20vw', '-30vh', '50deg', 0.2)}>
          <Defibrillator className="warm-float w-full text-(--w-linen)/45 [animation-delay:-5s]" />
        </div>
        <div className="fx-float absolute bottom-[16%] left-[22%] hidden w-16 md:block" style={float('-25vw', '30vh', '-30deg', 0.2)}>
          <Helmet className="warm-float w-full text-(--w-linen)/35 [animation-delay:-2s]" />
        </div>
        <Container>
          <p className="fx-statement-text relative text-center font-sans text-[clamp(2.4rem,1.4rem+5vw,6.2rem)] leading-[1] tracking-[-0.045em]">
            Garder son calme.
            <br />
            <span className="text-(--w-linen)/55">Sauver, simplement.</span>
          </p>
        </Container>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ 5. Human voice */
export function Voice() {
  return (
    <section id="equipe" className="fx-layer scroll-mt-20 bg-(--w-linen) py-28 text-(--w-dark) sm:py-40">
      <Container>
        <ScrollWords
          as="blockquote"
          min={0.12}
          className="font-sans text-[clamp(2.1rem,1.2rem+4.4vw,5.6rem)] leading-[1.06] tracking-[-0.035em] [--stagger:0] md:[--stagger:5vw]"
          lines={['Je crois qu’un geste', 'appris dans le calme', 'reste pour la vie.']}
        />
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div data-fx="enter" className="fx-grow relative aspect-[4/3] overflow-hidden bg-(--w-sand) lg:col-span-7">
            <div aria-hidden className="fx-grow-inner absolute inset-0">
              <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 80% at 30% 20%, rgba(232,186,140,0.45), transparent 70%)' }} />
              <Helmet className="absolute bottom-[12%] left-[10%] w-[22%] text-(--w-dark)/25" />
              <HeartPulse className="absolute top-[14%] right-[12%] w-[18%] text-(--w-accent)/45" />
            </div>
            <p className="absolute right-5 bottom-5 font-mono text-[10px] tracking-[0.14em] text-(--w-dark)/45 uppercase">Portrait à venir · le formateur en séance</p>
          </div>
          <div className="fx-reveal lg:col-span-5" style={{ '--d': '150ms' } as CSSProperties}>
            <p className="text-lg leading-relaxed text-(--w-ink2)">
              Avant de former, j’ai passé des années au contact de l’urgence. Ce que j’y ai appris, je le transmets simplement : des gestes clairs, répétés sans pression jusqu’à devenir des réflexes.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-(--w-ink2)">
              Ici, personne n’est jugé. On a le droit de se tromper, de recommencer, de poser toutes les questions. Le matériel est entretenu comme s’il devait servir demain, et chaque scénario ressemble à votre quotidien.
            </p>
            <p className="mt-8 flex items-center gap-3 text-sm">
              <span className="h-px w-8 bg-(--w-accent)" />
              <span><span className="font-medium">L’équipe de formateurs</span> · <span className="text-(--w-ink2)">issus du monde de l’urgence</span></span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ 6. Teaching, three pillars */
const PILLARS = [
  {
    title: 'Pratique & Réalisme',
    text: '80 % de mise en situation concrète, mannequins connectés, scénarios adaptés à votre quotidien ou à votre poste de travail.',
    Icon: Circles,
    card: 'bg-(--w-dark) text-(--w-linen)',
    accent: 'text-[#e3a58f]',
  },
  {
    title: 'Calme & Bienveillance',
    text: 'Petits groupes, droit à l’erreur, répétition des gestes jusqu’à l’automatisme serein.',
    Icon: Sun,
    card: 'bg-(--w-accent) text-(--w-linen)',
    accent: 'text-(--w-linen)',
  },
  {
    title: 'Ancrage & Suivi',
    text: 'Un mémo récapitulatif remis à chaque participant, des conseils d’équipement et le suivi de vos recyclages.',
    Icon: Memo,
    card: 'bg-(--w-sage) text-(--w-linen)',
    accent: 'text-[#cfe0d5]',
  },
]

export function Pillars() {
  return (
    <section className="fx-layer bg-(--w-linen) pb-28 text-(--w-dark) sm:pb-40">
      <Container>
        <div className="flex items-end justify-between gap-6 border-t border-(--w-line) pt-10">
          <h2 className="fx-reveal font-sans text-[clamp(2.4rem,1.6rem+3.4vw,4.5rem)] leading-[1] font-normal tracking-[-0.04em]">Notre pédagogie</h2>
          <p className="hidden max-w-xs text-[15px] text-(--w-ink2) md:block">Trois principes, appliqués à chaque session, quel que soit le public.</p>
        </div>
        <ol className="mt-12 grid gap-3 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <li key={p.title} className={`fx-reveal group flex min-h-[26rem] flex-col justify-between rounded-[6px] p-6 transition-[border-radius] duration-500 hover:rounded-[28px] sm:p-7 ${p.card}`} style={{ '--d': `${i * 140}ms` } as CSSProperties}>
              <div className="flex items-start justify-between">
                <p.Icon className={`w-24 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6 ${p.accent}`} />
                <span className="flex size-7 items-center justify-center rounded-[4px] bg-black/15 font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div>
                <h3 className={`font-sans text-[1.6rem] font-normal tracking-[-0.02em] ${p.accent}`}>{p.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed opacity-85">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ 7. Reviews and trust */
const QUOTES = [
  { text: 'Je redoutais la partie pratique. On a répété jusqu’à ce que ce soit naturel, sans jamais se sentir jugé. Je repars rassurée.', who: 'Participante PSC', role: 'Particulier' },
  { text: 'Des scénarios construits à partir de nos ateliers : nos équipes ont tout de suite fait le lien avec leur poste.', who: 'Responsable RH', role: 'Maison de maroquinerie' },
  { text: 'Organisation souple, formateur au calme impressionnant. Nos SST sont prêts, et ça se sent sur le chantier.', who: 'Conducteur de travaux', role: 'Entreprise du BTP' },
]

export function Reviews({ global, outcomes }: { global: RatingStats; outcomes: { attendees: number; successRate: number | null } }) {
  const figures = [
    { v: global.average != null ? `${formatScore(global.average)}/5` : '—', l: 'Satisfaction', n: `${global.responses} évaluations` },
    { v: String(outcomes.attendees), l: 'Personnes formées', n: '12 derniers mois' },
    { v: outcomes.successRate != null ? formatPercent(outcomes.successRate) : '—', l: 'Réussite', n: 'Formations certifiantes' },
    { v: global.responseRate != null ? formatPercent(global.responseRate) : '—', l: 'Taux de réponse', n: 'Questionnaires de fin de session' },
  ]
  return (
    <section id="avis" className="fx-layer scroll-mt-20 bg-(--w-sand) py-28 text-(--w-dark) sm:py-40">
      <Container>
        <h2 className="fx-reveal font-sans text-[clamp(2.4rem,1.6rem+3.4vw,4.5rem)] leading-[1] font-normal tracking-[-0.04em]">Ils en parlent</h2>
        <ul className="mt-14 grid gap-3 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <li key={q.who} className={`fx-reveal flex flex-col justify-between rounded-[6px] bg-(--w-linen) p-7 ${i === 1 ? 'lg:mt-16' : ''}`} style={{ '--d': `${i * 140}ms` } as CSSProperties}>
              <p className="font-serif text-[1.45rem] leading-[1.35] tracking-[-0.01em] [font-variation-settings:'SOFT'_100]">« {q.text} »</p>
              <p className="mt-8 text-sm">
                <span className="font-medium">{q.who}</span> <span className="text-(--w-ink2)">· {q.role}</span>
              </p>
            </li>
          ))}
        </ul>
        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-(--w-dark)/15 pt-10 lg:grid-cols-4">
          {figures.map((f) => (
            <div key={f.l}>
              <CountUp value={f.v} className="font-mono text-[clamp(2rem,1.4rem+2vw,3.2rem)] leading-none tracking-[-0.04em]" />
              <dt className="mt-3 text-sm font-medium">{f.l}</dt>
              <p className="mt-1 text-xs text-(--w-ink2)">{f.n}</p>
            </div>
          ))}
        </dl>
        <div className="mt-12 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-(--w-sage) px-3 py-1.5 text-xs text-(--w-linen)">✓ Certification Qualiopi</span>
          <span className="rounded-full bg-(--w-dark)/[0.07] px-3 py-1.5 text-xs">Formateurs certifiés et à jour</span>
          <span className="rounded-full bg-(--w-dark)/[0.07] px-3 py-1.5 text-xs">Exemples de témoignages · données de démonstration</span>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ 8. Where we work + contact */
export function WhereContact() {
  const zones = ['Trappes & Yvelines', 'Paris & Île-de-France', 'Partout en France, sur site']
  return (
    <section id="contact" className="fx-layer scroll-mt-20 bg-(--w-linen) py-28 text-(--w-dark) sm:py-40">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="fx-reveal font-sans text-[clamp(2.4rem,1.6rem+3.4vw,4.5rem)] leading-[1] font-normal tracking-[-0.04em]">Où nous intervenons</h2>
          <ul className="mt-10 border-t border-(--w-line)">
            {zones.map((z, i) => (
              <li key={z} className="fx-reveal flex items-baseline gap-4 border-b border-(--w-line) py-5" style={{ '--d': `${i * 120}ms` } as CSSProperties}>
                <span className="font-mono text-xs text-(--w-accent)">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-sans text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] tracking-[-0.02em]">{z}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-(--w-ink2)">Dans notre salle de Trappes, dans des salles partenaires, ou directement dans vos locaux : nous venons avec tout le matériel.</p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-(--w-ink2) uppercase">Téléphone</dt>
              <dd className="mt-2 font-mono text-xl"><a href={`tel:${SITE.phoneHref}`} className="hover:text-(--w-accent)">{SITE.phone}</a></dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-(--w-ink2) uppercase">E-mail</dt>
              <dd className="mt-2 text-lg"><a href={`mailto:${SITE.email}`} className="underline decoration-(--w-line) underline-offset-4 hover:decoration-(--w-dark)">{SITE.email}</a></dd>
            </div>
          </dl>
        </div>
        <div className="fx-reveal rounded-[6px] bg-(--w-sand) p-6 sm:p-8 lg:col-span-6" style={{ '--d': '200ms' } as CSSProperties}>
          <p className="font-sans text-[1.6rem] tracking-[-0.02em]">Une question ? Écrivez-nous.</p>
          <p className="mt-2 mb-8 text-sm text-(--w-ink2)">Réponse en moins de 24 h, du lundi au vendredi.</p>
          <ContactForm />
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ Footer */
export function WarmFooter() {
  return (
    <footer className="fx-layer overflow-hidden bg-(--w-accent) pt-16 text-(--w-linen)">
      <Container className="grid gap-10 sm:grid-cols-3">
        <div>
          <NumberTag n={1} label="Menu" />
          <ul className="mt-5 space-y-1.5 text-lg">
            {NAV.map((n) => <li key={n.href}><Link href={n.href} className="hover:opacity-70">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <NumberTag n={2} label="Formations" />
          <ul className="mt-5 space-y-1.5 text-lg">
            {SHEETS.map((s) => <li key={s.title}><Link href={s.href} className="hover:opacity-70">{s.short}</Link></li>)}
          </ul>
        </div>
        <div className="sm:text-right">
          <div className="sm:flex sm:justify-end"><NumberTag n={3} label="Contact" /></div>
          <p className="mt-5 text-lg"><a href={`mailto:${SITE.email}`} className="hover:opacity-70">{SITE.email}</a></p>
          <p className="text-lg"><a href={`tel:${SITE.phoneHref}`} className="hover:opacity-70">{SITE.phone}</a></p>
          <p className="mt-3 text-sm opacity-80">{SITE.address.street}<br />{SITE.address.postcode} {SITE.address.city}</p>
        </div>
      </Container>
      <p aria-hidden data-fx="bottom" className="mt-10 -mb-[0.2em] text-center font-serif text-[min(14.5vw,19rem)] leading-[0.9] tracking-[-0.03em] whitespace-nowrap select-none [font-variation-settings:'SOFT'_100,'WONK'_1]">
        <Letters text="SOS Secours" className="fx-wave" />
      </p>
      <div className="relative bg-(--w-accent)">
        <Container className="flex flex-col gap-3 border-t border-(--w-linen)/20 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="opacity-80">© 2026 SOS-Secours · {SITE.nda}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL_LINKS.map((l) => <li key={l.href}><Link href={l.href} className="opacity-80 hover:opacity-100">{l.label}</Link></li>)}
          </ul>
        </Container>
      </div>
    </footer>
  )
}
