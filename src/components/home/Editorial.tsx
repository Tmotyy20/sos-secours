import Link from 'next/link'

import type { Course, Reference, Sector } from '@/payload-types'
import { formatDate, formatPercent, formatPrice, formatScore } from '@/lib/format'
import { MODALITIES, labelOf } from '@/lib/options'
import type { SessionWithSeats } from '@/lib/queries'
import type { RatingStats } from '@/lib/ratings'
import { SITE } from '@/lib/site'

import { ButtonLink } from '../ui/Button'
import { ArrowRight } from '../ui/Icons'
import { Container, DemoTag, PhotoSlot } from '../ui/Layout'

/*
 * Home page, direction C « Éditoriale » (design.md at the repo root).
 * Warm linen palette, Fraunces + Inter, monospace for practical data (durations, dates, prices).
 * Only facts from the current site or the demo data: no invented testimonial, figure or biography.
 */

const pad = (n: number) => String(n).padStart(2, '0')
const shortDate = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }).replace('.', '')
/** First sentence of a field, without the client-confirmation markers (shown in full on the course page). */
const firstSentence = (text: string) => text.replace(/\s*\[À CONFIRMER CLIENT[^\]]*\]\.?/g, '').split(/(?<=\.)\s/)[0].replace(/\.$/, '')

function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase ${className}`}>{children}</p>
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-sm font-medium text-ink decoration-accent underline-offset-[6px] hover:underline">
      {children} <ArrowRight className="size-4 text-accent transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  )
}

/* ---------- 1. Hero: calm promise + direct access to the next sessions ---------- */
export function EditorialHero({ sessions }: { sessions: SessionWithSeats[] }) {
  return (
    <section className="border-b border-line">
      <Container className="grid gap-12 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-12 lg:gap-16 lg:pt-20 lg:pb-24">
        <div className="reveal lg:col-span-7 lg:pt-6">
          <Eyebrow>Formation aux gestes qui sauvent · Trappes (78)</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.5rem,1.7rem+3.9vw,4.9rem)] leading-[1.04] font-normal tracking-[-0.02em]">
            Les gestes qui sauvent, appris avec <em className="text-accent">calme</em> et assurance.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
            Secourisme, incendie, risque électrique. Nous formons les équipes du luxe et du BTP, dans nos locaux ou sur vos sites, avec des formateurs issus du monde de l’urgence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#prochaines-sessions" arrow className="rounded-full! bg-accent! hover:bg-accent-strong!">Voir les prochaines dates</ButtonLink>
            <ButtonLink href="/devis" variant="secondary" className="rounded-full!">Organiser une session dans mon entreprise</ButtonLink>
          </div>
        </div>

        <div className="reveal relative lg:col-span-5" style={{ animationDelay: '120ms' }}>
          <PhotoSlot label="Petit groupe en pratique, salle claire" className="aspect-[4/3] rounded-sm lg:aspect-[4/5]" />
          <div id="prochaines-sessions" className="scroll-mt-28 border border-line bg-paper p-5 shadow-[0_18px_40px_-24px_rgba(28,27,25,0.35)] sm:p-6 lg:absolute lg:-bottom-10 lg:-left-16 lg:w-[min(26rem,100%)]">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="font-serif text-xl">Prochaines sessions</p>
              <DemoTag className="whitespace-nowrap" />
            </div>
            <ul className="mt-4 divide-y divide-line">
              {sessions.map((s) => {
                const course = typeof s.course === 'object' ? (s.course as Course) : null
                if (!course) return null
                return (
                  <li key={s.id}>
                    <Link href={`/formations/${course.slug}/inscription?session=${s.id}`} className="group grid grid-cols-[4.2rem_1fr_auto] items-baseline gap-3 py-3">
                      <span className="font-mono text-[13px] text-ink">{shortDate(s.startDate)}</span>
                      <span className="text-sm leading-snug group-hover:text-accent">{course.shortTitle || course.title}</span>
                      <span className={`font-mono text-[11px] whitespace-nowrap ${s.seatsLeft <= 2 ? 'text-accent' : 'text-success'}`}>
                        {s.seatsLeft} {s.seatsLeft > 1 ? 'places' : 'place'}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 text-xs text-ink-soft">Sessions inter-entreprises à Trappes. En intra : à la date de votre choix.</p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 2. Catalogue as an index of editorial course sheets ---------- */
export function CourseIndex({ courses, stats, total }: { courses: Course[]; stats: Map<number, RatingStats>; total: number }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Le catalogue</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,1.5rem+2.2vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">Une fiche claire pour chaque formation</h2>
          </div>
          <p className="max-w-md text-ink-soft lg:col-span-5">Durée, format, reconnaissance et tarif en un coup d’œil. Le programme détaillé, les prérequis et le financement sont sur chaque fiche.</p>
        </div>

        <ol className="mt-12 border-t border-ink">
          {courses.map((c, i) => {
            const r = stats.get(c.id)
            return (
              <li key={c.id} className="border-b border-line">
                <article className="group relative grid gap-4 py-7 transition-colors hover:bg-ivory-deep/60 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:px-4">
                  <span className="font-mono text-xs text-accent lg:col-span-1 lg:pt-2">{pad(i + 1)}</span>
                  <div className="lg:col-span-4">
                    <h3 className="text-[1.7rem] leading-tight font-normal">
                      <Link href={`/formations/${c.slug}`} className="after:absolute after:inset-0">{c.title}</Link>
                    </h3>
                    <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
                  </div>
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-[4.5rem_6.5rem_1fr_8rem] lg:col-span-7 lg:pt-2">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-soft uppercase">Durée</dt>
                      <dd className="mt-1 font-mono text-[13px]">{c.durationHours} h</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-soft uppercase">Format</dt>
                      <dd className="mt-1">{(c.modalities ?? []).map((m) => labelOf(MODALITIES, m).replace('-entreprises', '').replace('-entreprise', '')).join(' · ')}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-soft uppercase">Reconnaissance</dt>
                      <dd className="mt-1 line-clamp-2 leading-snug" title={firstSentence(c.recognition)}>{firstSentence(c.recognition)}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-soft uppercase">Tarif</dt>
                      <dd className="mt-1 font-mono text-[13px]">{c.priceFrom ? `dès ${formatPrice(c.priceFrom)} HT` : 'Sur devis'}</dd>
                      {r?.publishable && r.average != null && (
                        <dd className="mt-1 font-mono text-[11px] text-success">{formatScore(r.average)}/5 · {r.responses} avis</dd>
                      )}
                    </div>
                  </dl>
                </article>
              </li>
            )
          })}
        </ol>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TextLink href="/formations">Voir les {total} formations, avec filtres</TextLink>
          <p className="text-xs text-ink-soft">Notes : moyenne des évaluations de fin de session, publiée à partir de 5 réponses.</p>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 3. Two worlds: luxury and construction ---------- */
export function SectorPair({ sectors }: { sectors: Sector[] }) {
  return (
    <section className="bg-ivory-deep py-20 sm:py-28">
      <Container>
        <Eyebrow>Pour les entreprises</Eyebrow>
        <h2 className="mt-5 max-w-2xl text-[clamp(2rem,1.5rem+2.2vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">Deux univers, une même exigence</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
          {sectors.map((s, i) => (
            <Link key={s.id} href={`/secteurs/${s.slug}`} className="group block">
              <PhotoSlot label={i === 0 ? 'Boutique ou atelier, formation en situation' : 'Chantier, exercice en conditions réelles'} className="aspect-[16/10] rounded-sm" />
              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
                <h3 className="text-3xl font-normal">{s.name}</h3>
              </div>
              <p className="mt-3 max-w-md pl-9 text-ink-soft">{s.tagline}</p>
              <span className="mt-5 ml-9 inline-flex items-center gap-2 text-sm font-medium decoration-accent underline-offset-[6px] group-hover:underline">
                Enjeux et formations <ArrowRight className="size-4 text-accent transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------- 4. The people behind SOS SECOURS (current-site facts only) ---------- */
export function TeamVoice() {
  const aims = ['Limiter les accidents au travail.', 'Insuffler une culture de la sécurité.', 'Améliorer la qualité de vie au travail.']
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <PhotoSlot label="Portrait de l’équipe de formateurs" className="aspect-[4/5] rounded-sm" />
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>L’équipe</Eyebrow>
          <blockquote className="mt-6 font-serif text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.18] tracking-[-0.01em]">
            « Tous nos intervenants sont issus du monde de l’urgence. »
          </blockquote>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Chacun a suivi une formation de formateur et se tient à jour de ses compétences. Nous adaptons la durée et le contenu au contexte et au public : un atelier de maroquinerie ne se prépare pas comme une base vie de chantier.
          </p>
          <div className="mt-10 border-t border-line pt-8">
            <p className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">Ce que nous visons</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {aims.map((a) => (
                <li key={a} className="border-l-2 border-success pl-4 text-[15px] leading-snug">{a}</li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-sm text-accent">[À CONFIRMER CLIENT : présentation du fondateur ou des formateurs, à la première personne, avec portrait]</p>
        </div>
      </Container>
    </section>
  )
}

/* ---------- 5. Three numbered principles (current site: « Pourquoi SOS SECOURS ? ») ---------- */
export function Principles() {
  const items = [
    { title: 'Disponibilité', text: 'Agilité et souplesse dans l’organisation des sessions. Une réponse à votre demande en moins de 24 h.' },
    { title: 'Adaptabilité', text: 'Durée et contenu ajustés à votre contexte, à vos locaux et à votre public, en inter ou dans votre entreprise.' },
    { title: 'Professionnalisme', text: 'Des intervenants issus de l’urgence, formés à la pédagogie et à jour de leurs compétences.' },
  ]
  return (
    <section className="border-y border-line bg-paper py-20 sm:py-24">
      <Container>
        <Eyebrow>Notre manière de former</Eyebrow>
        <ol className="mt-10 grid gap-12 md:grid-cols-3 md:gap-10">
          {items.map((p, i) => (
            <li key={p.title}>
              <span className="font-mono text-sm text-accent">{pad(i + 1)} —</span>
              <h3 className="mt-3 text-[1.9rem] leading-tight font-normal">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

/* ---------- 6. Proof: measured results, references, certification ---------- */
export function Proof({
  global,
  outcomes,
  references,
}: {
  global: RatingStats
  outcomes: { completionRate: number | null; successRate: number | null }
  references: Reference[]
}) {
  const figures = [
    { value: global.average != null ? `${formatScore(global.average)}/5` : '—', label: 'Satisfaction moyenne', note: `${global.responses} réponses` },
    { value: global.responseRate != null ? formatPercent(global.responseRate) : '—', label: 'Taux de réponse', note: `${global.invitations} participants interrogés` },
    { value: outcomes.successRate != null ? formatPercent(outcomes.successRate) : '—', label: 'Réussite', note: 'Formations certifiantes' },
    { value: outcomes.completionRate != null ? formatPercent(outcomes.completionRate) : '—', label: 'Accomplissement', note: 'Formation suivie en entier' },
  ]
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Preuves de confiance</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,1.5rem+2.2vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">Des résultats mesurés, avec leur méthode</h2>
          </div>
          <DemoTag />
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 border-t border-ink lg:grid-cols-4 lg:gap-x-10">
          {figures.map((f) => (
            <div key={f.label} className="border-b border-line py-7">
              <dd className="font-mono text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] leading-none tracking-[-0.03em]">{f.value}</dd>
              <dt className="mt-4 text-sm font-medium">{f.label}</dt>
              <p className="mt-1 text-xs text-ink-soft">{f.note}</p>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-ink-soft">
          Du {formatDate(global.period.from)} au {formatDate(global.period.to)}, calcul automatique à partir des questionnaires et des résultats de fin de session.{' '}
          <Link href="/qualite#methode" className="underline underline-offset-4">Méthode de calcul</Link>
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">Ils ont formé leurs équipes avec nous</p>
            <p className="mt-5 font-serif text-[1.45rem] leading-[1.6] text-ink">
              {references.map((r, i) => (
                <span key={r.id}>
                  <span className="whitespace-nowrap">{r.name}</span>
                  {i < references.length - 1 && <> <span className="mx-1 text-accent/70" aria-hidden>·</span> </>}
                </span>
              ))}
            </p>
            <div className="mt-5"><TextLink href="/references">Toutes les références</TextLink></div>
          </div>
          <div className="border border-line bg-paper p-6 lg:col-span-4">
            <p className="font-serif text-2xl">Qualiopi</p>
            <p className="mt-1 text-sm text-ink-soft">Processus certifié. Catégorie : <span className="text-accent">[À CONFIRMER CLIENT : catégorie d’actions certifiée]</span></p>
            <p className="mt-4 text-xs leading-relaxed text-ink-soft">{SITE.nda}</p>
            <div className="mt-5"><TextLink href="/qualite">Démarche qualité</TextLink></div>
          </div>
        </div>
        <p className="mt-6 text-xs text-ink-soft">Témoignages et logos : à intégrer après accord écrit des clients concernés.</p>
      </Container>
    </section>
  )
}

/* ---------- 7. Where we work, direct contact ---------- */
export function WhereAndContact() {
  return (
    <section className="border-t border-line bg-ivory-deep py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">Où nous formons</p>
          <h2 className="mt-5 text-[clamp(2rem,1.5rem+2.2vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">Dans nos locaux à Trappes, ou chez vous.</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
            Sessions inter-entreprises à Trappes (Yvelines). En intra, nous venons sur vos sites : boutiques, ateliers, sièges, chantiers.
          </p>
          <p className="mt-4 text-sm text-accent">[À CONFIRMER CLIENT : villes et régions couvertes]</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <dl className="divide-y divide-line border-y border-line">
            <div className="py-5">
              <dt className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">Téléphone</dt>
              <dd className="mt-2 font-mono text-2xl"><a href={`tel:${SITE.phoneHref}`} className="hover:text-accent">{SITE.phone}</a></dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">E-mail</dt>
              <dd className="mt-2 text-lg"><a href={`mailto:${SITE.email}`} className="underline decoration-line underline-offset-4 hover:decoration-ink">{SITE.email}</a></dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[11px] tracking-[0.16em] text-ink-soft uppercase">Adresse et horaires</dt>
              <dd className="mt-2 text-ink">{SITE.address.street}, {SITE.address.postcode} {SITE.address.city}<br />{SITE.hours}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/devis" arrow className="rounded-full! bg-accent! hover:bg-accent-strong!">Demander un devis</ButtonLink>
            <ButtonLink href="/contact" variant="secondary" className="rounded-full!">Nous écrire</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
