import Link from 'next/link'

import type { Course, Reference, Sector } from '@/payload-types'
import { formatDate, formatPercent, formatScore } from '@/lib/format'
import type { RatingStats } from '@/lib/ratings'
import { SITE } from '@/lib/site'

import { CourseCard } from '../course/CourseCard'
import { ButtonLink } from '../ui/Button'
import { ArrowRight } from '../ui/Icons'
import { Container, DemoTag, PhotoSlot, Section, SectionHeading } from '../ui/Layout'

type Dark = { dark?: boolean }

/* ---------- Hero, direction A « Maison » ---------- */
export function HeroA() {
  return (
    <div className="relative border-b border-line">
      <Container className="grid gap-10 pt-12 pb-14 sm:pt-20 sm:pb-20 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-24 lg:pb-24">
        <div className="reveal lg:col-span-7">
          <p className="eyebrow mb-6">Organisme de formation à la sécurité · Trappes (78)</p>
          <h1 className="text-display">
            Des équipes prêtes à agir, <em className="text-accent not-italic">à la hauteur</em> de vos exigences.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
            Secourisme, incendie, risque électrique : nous formons les équipes du luxe et du BTP, sur votre site ou dans nos locaux, avec des formateurs issus du monde de l’urgence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/devis" arrow>Demander un devis</ButtonLink>
            <ButtonLink href="/formations" variant="secondary">Voir les formations</ButtonLink>
          </div>
          <p className="mt-6 text-sm text-ink-soft">Réponse sous 24 h ouvrées · {SITE.phone}</p>
        </div>
        <div className="reveal hidden lg:col-span-5 lg:block" style={{ animationDelay: '120ms' }}>
          <PhotoSlot label="Mise en situation, formation SST" className="aspect-[4/5]" />
        </div>
      </Container>
    </div>
  )
}

/* ---------- Hero, direction B « Institution » ---------- */
export function HeroB() {
  return (
    <div className="bg-ink text-ivory">
      <Container className="grid gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-2 lg:items-center lg:pt-24 lg:pb-24">
        <div className="reveal">
          <p className="eyebrow mb-6 text-ivory/60!">SOS SECOURS · Formation à la sécurité</p>
          <h1 className="text-display">La sécurité de vos équipes est un savoir-faire.</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/75">
            Secourisme, incendie, risque électrique. Pour les maisons du luxe et les acteurs du BTP, des formations précises, mesurées, conduites par des professionnels de l’urgence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/devis" variant="light" arrow>Demander un devis</ButtonLink>
            <ButtonLink href="/formations" variant="secondary" className="border-ivory/40! text-ivory! hover:bg-ivory! hover:text-ink!">Le catalogue</ButtonLink>
          </div>
        </div>
        <PhotoSlot label="Formateur en intervention" tone="dark" className="reveal aspect-[16/11]" />
      </Container>
    </div>
  )
}

/* ---------- Two entries: Luxe / BTP ---------- */
export function SectorEntries({ sectors, dark }: { sectors: Sector[] } & Dark) {
  return (
    <Section className={dark ? 'bg-ivory-deep' : ''}>
      <SectionHeading eyebrow="Deux univers, une même exigence" title="Votre secteur, vos contraintes" />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {sectors.map((s, i) => (
          <Link key={s.id} href={`/secteurs/${s.slug}`} className="group relative block overflow-hidden border border-line bg-paper transition-colors duration-300 hover:border-ink">
            <PhotoSlot label={i === 0 ? 'Boutique ou atelier' : 'Chantier, base vie'} className="aspect-[16/9]" />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-4xl">{s.name}</h3>
              <p className="mt-3 max-w-md text-ink-soft">{s.tagline}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.08em] uppercase">
                Découvrir <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}

/* ---------- Featured courses ---------- */
export function FeaturedCourses({ courses, stats }: { courses: Course[]; stats: Map<number, RatingStats> }) {
  return (
    <Section className="border-t border-line">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Formations phares" title="Les essentiels, maîtrisés" />
        <Link href="/formations" className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.08em] uppercase hover:text-accent">
          Tout le catalogue <ArrowRight />
        </Link>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} stats={stats.get(c.id)} withPhoto />
        ))}
      </div>
    </Section>
  )
}

/* ---------- Quality indicators (computed, demo) ---------- */
export function Indicators({
  global,
  outcomes,
  dark,
}: {
  global: RatingStats
  outcomes: { completionRate: number | null; successRate: number | null }
} & Dark) {
  const items = [
    { value: global.average != null ? `${formatScore(global.average)} / 5` : '—', label: 'Satisfaction moyenne', note: `${global.responses} réponses` },
    { value: global.responseRate != null ? formatPercent(global.responseRate) : '—', label: 'Taux de réponse', note: `${global.invitations} participants interrogés` },
    { value: outcomes.successRate != null ? formatPercent(outcomes.successRate) : '—', label: 'Taux de réussite', note: 'Formations certifiantes' },
    { value: outcomes.completionRate != null ? formatPercent(outcomes.completionRate) : '—', label: 'Taux d’accomplissement', note: 'Formation suivie en entier' },
  ]
  return (
    <section className={dark ? 'bg-ink py-20 text-ivory sm:py-28' : 'border-y border-line bg-paper py-20 sm:py-28'}>
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`eyebrow mb-5 ${dark ? 'text-ivory/60!' : ''}`}>Qualité mesurée</p>
            <h2 className="text-title">Nos résultats, avec leur méthode</h2>
          </div>
          <DemoTag className={dark ? 'border-ivory/20! bg-transparent! text-ivory/70!' : ''} />
        </div>
        <dl className={`mt-12 grid grid-cols-2 gap-px lg:grid-cols-4 ${dark ? 'bg-ivory/15' : 'bg-line'}`}>
          {items.map((i) => (
            <div key={i.label} className={`p-6 sm:p-8 ${dark ? 'bg-ink' : 'bg-paper'}`}>
              <dd className="font-serif text-[2.4rem] leading-none sm:text-5xl">{i.value}</dd>
              <dt className="mt-4 text-sm font-medium">{i.label}</dt>
              <p className={`mt-1 text-xs ${dark ? 'text-ivory/55' : 'text-ink-mute'}`}>{i.note}</p>
            </div>
          ))}
        </dl>
        <p className={`mt-6 text-xs ${dark ? 'text-ivory/60' : 'text-ink-soft'}`}>
          Période : du {formatDate(global.period.from)} au {formatDate(global.period.to)}. Calcul automatique à partir des questionnaires et des résultats de fin de session.{' '}
          <Link href="/qualite#methode" className="underline underline-offset-4">Méthode de calcul</Link>
        </p>
      </Container>
    </section>
  )
}

/* ---------- Why SOS SECOURS (facts from the current site) ---------- */
export function WhyUs() {
  const pillars = [
    { title: 'Disponibilité', text: 'Une réponse à votre demande en moins de 24 h. Agilité et souplesse dans l’organisation des sessions.' },
    { title: 'Adaptabilité', text: 'La durée et le contenu de chaque formation s’ajustent à votre contexte, à vos locaux et à votre public.' },
    { title: 'Professionnalisme', text: 'Tous nos intervenants sont issus du monde de l’urgence, formés à la pédagogie et à jour de leurs compétences.' },
  ]
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Pourquoi SOS SECOURS" title="Un acteur de la sécurité, pas un simple prestataire" />
        </div>
        <ol className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pt-14">
          {pillars.map((p, i) => (
            <li key={p.title} className="border-t border-ink pt-6">
              <span className="font-serif text-xl text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* ---------- References (names as text until logos are authorised) ---------- */
export function ReferencesStrip({ references }: { references: Reference[] }) {
  return (
    <Section className="border-t border-line">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Références" title="Ils nous ont confié la formation de leurs équipes" />
        <Link href="/references" className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.08em] uppercase hover:text-accent">
          Toutes les références <ArrowRight />
        </Link>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-5">
        {references.slice(0, 10).map((r) => (
          <li key={r.id} className="flex min-h-24 items-center justify-center bg-ivory px-4 py-6 text-center font-serif text-xl leading-tight text-ink-soft">
            {r.name}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-mute">Logos à intégrer après autorisation écrite de chaque organisation.</p>
    </Section>
  )
}

/* ---------- Qualiopi ---------- */
export function QualiopiBlock() {
  return (
    <Section className="bg-ivory-deep">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex aspect-[3/2] max-w-xs flex-col items-center justify-center border border-line bg-paper p-6 text-center">
            <span className="font-serif text-3xl tracking-wide">Qualiopi</span>
            <span className="mt-2 text-xs text-ink-soft">processus certifié</span>
            <span className="mt-4 text-[10px] tracking-[0.14em] text-ink-mute uppercase">Logo officiel à intégrer selon la charte</span>
          </div>
        </div>
        <div className="md:col-span-8">
          <p className="eyebrow mb-5">Certification</p>
          <h2 className="text-title">Un processus certifié Qualiopi</h2>
          <p className="mt-6 max-w-2xl text-ink-soft">
            La certification qualité a été délivrée au titre de la catégorie d’actions suivante : <span className="text-accent">[À CONFIRMER CLIENT : catégorie d’actions certifiée]</span>. Chaque fiche formation publie les informations exigées par le référentiel national qualité.
          </p>
          <p className="mt-4 text-sm text-ink-soft">{SITE.nda}</p>
          <Link href="/qualite" className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.08em] uppercase hover:text-accent">
            Notre démarche qualité <ArrowRight />
          </Link>
        </div>
      </div>
    </Section>
  )
}

/* ---------- Closing call to action ---------- */
export function ClosingCta({ dark }: Dark) {
  return (
    <section className={dark ? 'bg-accent-strong py-20 text-ivory sm:py-24' : 'py-20 sm:py-28'}>
      <Container>
        <div className={`flex flex-col gap-8 md:flex-row md:items-center md:justify-between ${dark ? '' : 'border border-ink p-8 sm:p-12'}`}>
          <div className="max-w-2xl">
            <h2 className="text-title">Parlons de vos équipes.</h2>
            <p className={`mt-4 ${dark ? 'text-ivory/80' : 'text-ink-soft'}`}>Formation catalogue ou dispositif sur mesure : décrivez votre besoin, nous revenons vers vous sous 24 h ouvrées.</p>
          </div>
          <ButtonLink href="/devis" variant={dark ? 'light' : 'primary'} arrow className="shrink-0">
            Demander un devis
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
