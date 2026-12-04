import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { MarkedText } from '@/components/course/MarkedText'
import { RatingPanel } from '@/components/course/Rating'
import { SessionList } from '@/components/course/SessionList'
import { ButtonLink } from '@/components/ui/Button'
import { CheckIcon } from '@/components/ui/Icons'
import { Container, DemoTag, PhotoSlot } from '@/components/ui/Layout'
import { formatDate, formatPrice } from '@/lib/format'
import { labelOf, MODALITIES, THEMES } from '@/lib/options'
import { getPayloadClient } from '@/lib/payload'
import { getCourse, getReferences, getUpcomingSessions, sectorsOf } from '@/lib/queries'
import { getCourseRating } from '@/lib/ratings'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).slug)
  return course ? { title: course.title, description: course.summary } : {}
}

export default async function CoursePage({ params }: Props) {
  const course = await getCourse((await params).slug)
  if (!course) notFound()

  const payload = await getPayloadClient()
  const sectors = sectorsOf(course)
  const [sessions, rating, references] = await Promise.all([
    getUpcomingSessions(course.id),
    getCourseRating(payload, course.id),
    Promise.all(sectors.map((s) => getReferences(s.id))).then((lists) => {
      const seen = new Map<number, string>()
      lists.flat().forEach((r) => seen.set(r.id, r.name))
      return [...seen.values()]
    }),
  ])
  const next = sessions.find((s) => s.seatsLeft > 0)

  // Every Qualiopi field, in the order of the national quality reference (CLAUDE.md §8).
  const qualiopi: [string, string][] = [
    ['Public visé', course.audience],
    ['Prérequis', course.prerequisites],
    ['Durée', course.duration],
    ['Modalités pédagogiques', course.teachingModes],
    ['Méthodes mobilisées', course.methods],
    ['Modalités d’évaluation', course.assessment],
    ['Type de reconnaissance', course.recognition],
    ['Délais d’accès', course.accessDelay],
    ['Tarifs', course.pricing],
    ['Modalités de financement', course.funding],
    ['Accessibilité handicap', course.accessibility],
    ['Contacts', course.contacts],
  ]

  return (
    <article>
      {/* ---------- Header ---------- */}
      <div
        className="on-dark relative overflow-hidden"
        style={{ backgroundImage: 'radial-gradient(55% 70% at 80% 20%, rgba(232,186,140,0.22), transparent 62%), radial-gradient(40% 55% at 5% 100%, rgba(184,58,45,0.18), transparent 70%), linear-gradient(180deg, #2a2520 0%, #1c1b19 80%)' }}
      >
        <Container className="pt-28 pb-16 sm:pt-32 sm:pb-24">
          <nav aria-label="Fil d’Ariane" className="text-xs text-ink-soft">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/formations" className="hover:text-ink">Formations</Link> /</li>
              <li><Link href={`/formations?theme=${course.theme}`} className="hover:text-ink">{labelOf(THEMES, course.theme)}</Link></li>
            </ol>
          </nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="reveal lg:col-span-7">
              <p className="eyebrow mb-5">{labelOf(THEMES, course.theme)}</p>
              <h1 className="text-title sm:text-[4.4rem]! sm:leading-[0.98]!"><span className="fx-line"><span>{course.title}</span></span></h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{course.summary}</p>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
                {[
                  ['Durée', course.duration],
                  ['Modalités', (course.modalities ?? []).map((m) => labelOf(MODALITIES, m)).join(', ')],
                  ['Tarif', course.priceFrom ? `Dès ${formatPrice(course.priceFrom)} HT` : 'Sur devis'],
                  ['Prochaine session', next ? formatDate(next.startDate) : 'Intra, sur demande'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="eyebrow">{k}</dt>
                    <dd className="mt-2 text-[15px] leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                {next ? (
                  <ButtonLink href={`/formations/${course.slug}/inscription?session=${next.id}`} arrow>S’inscrire</ButtonLink>
                ) : null}
                <ButtonLink href={`/devis?formation=${course.slug}`} variant={next ? 'secondary' : 'primary'} arrow={!next}>
                  Demander un devis
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-5">
              <PhotoSlot label={course.shortTitle ?? course.title} className="aspect-[4/3] lg:aspect-[4/5]" />
            </div>
          </div>
        </Container>
      </div>

      {/* ---------- Body ---------- */}
      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-16 lg:col-span-7">
          <section aria-labelledby="objectifs">
            <h2 id="objectifs" className="fx-reveal text-3xl sm:text-4xl">Objectifs</h2>
            <ul data-fx-stagger className="mt-6 space-y-3">
              {(course.objectives ?? []).map((o) => (
                <li key={o.id} className="flex gap-3">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                  <span>{o.item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="programme">
            <h2 id="programme" className="fx-reveal text-3xl sm:text-4xl">Programme</h2>
            <ol data-fx-stagger className="mt-6 divide-y divide-line border-y border-line">
              {(course.program ?? []).map((p, i) => (
                <li key={p.id} className="flex gap-5 py-4">
                  <span className="font-mono tracking-[-0.04em] text-lg text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span>{p.item}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="sessions" id="sessions" className="scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="sessions" className="fx-reveal text-3xl sm:text-4xl">Sessions inter-entreprises</h2>
              <DemoTag />
            </div>
            <div className="mt-6">
              <SessionList sessions={sessions} courseSlug={course.slug} />
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              En intra-entreprise, nous venons sur votre site aux dates de votre choix.{' '}
              <Link href={`/devis?formation=${course.slug}`} className="link-underline">Demander un devis</Link>
            </p>
          </section>

          <section aria-labelledby="infos">
            <h2 id="infos" className="fx-reveal text-3xl sm:text-4xl">Informations pratiques</h2>
            <p className="mt-3 text-sm text-ink-soft">Informations publiées conformément au référentiel national qualité (Qualiopi).</p>
            <dl data-fx-stagger className="mt-8 divide-y divide-line border-y border-line" data-testid="qualiopi-fields">
              {qualiopi.map(([k, v]) => (
                <div key={k} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr] sm:gap-8">
                  <dt className="text-sm font-medium">{k}</dt>
                  <dd className="text-[15px] leading-relaxed text-ink-soft"><MarkedText text={v} /></dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="space-y-6 lg:sticky lg:top-24">
            <RatingPanel stats={rating} />
            <div className="fx-reveal border border-ink p-6 sm:p-8">
              <p className="tracking-[-0.03em] text-2xl">Une question, un groupe, une date ?</p>
              <p className="mt-3 text-sm text-ink-soft">Nous adaptons durée, lieu et contenu à vos équipes. Réponse sous 24 h ouvrées.</p>
              <ButtonLink href={`/devis?formation=${course.slug}`} className="mt-6 w-full" arrow>Demander un devis</ButtonLink>
            </div>
            {references.length > 0 && (
              <div className="p-1">
                <p className="eyebrow">Ils font confiance à SOS SECOURS</p>
                <p className="mt-3 tracking-[-0.03em] text-xl leading-snug text-ink-soft">{references.join(' · ')}</p>
                <p className="mt-2 text-xs text-ink-mute">Organisations accompagnées par SOS SECOURS dans les secteurs {sectors.map((s) => s.name).join(' et ')}, toutes formations confondues.</p>
              </div>
            )}
          </div>
        </aside>
      </Container>
    </article>
  )
}
