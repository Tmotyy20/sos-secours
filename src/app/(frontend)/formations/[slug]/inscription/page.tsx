import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { RegistrationForm } from '@/components/forms/RegistrationForm'
import { ButtonLink } from '@/components/ui/Button'
import { Container, DemoTag } from '@/components/ui/Layout'
import { formatDate, formatPrice, formatTime } from '@/lib/format'
import { getCourse, getUpcomingSessions } from '@/lib/queries'

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ session?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCourse((await params).slug)
  return c ? { title: `Inscription · ${c.shortTitle ?? c.title}` } : {}
}

export default async function RegistrationPage({ params, searchParams }: Props) {
  const course = await getCourse((await params).slug)
  if (!course) notFound()
  const sessions = await getUpcomingSessions(course.id)
  const { session } = await searchParams

  return (
    <Container className="pt-28 pb-20 sm:pt-32 sm:pb-28">
      <nav aria-label="Fil d’Ariane" className="text-xs text-ink-soft">
        <Link href="/formations" className="hover:text-ink">Formations</Link> / <Link href={`/formations/${course.slug}`} className="hover:text-ink">{course.shortTitle ?? course.title}</Link> / Inscription
      </nav>
      <div className="mt-8 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow">Inscription inter-entreprises</p>
          <h1 className="mt-4 text-title">{course.title}</h1>
          <div className="mt-10">
            {sessions.length ? (
              <RegistrationForm
                courseSlug={course.slug}
                defaultSession={Number(session) || undefined}
                sessions={sessions.map((s) => ({
                  id: s.id,
                  label: formatDate(s.startDate),
                  detail: `${formatTime(s.startDate)} – ${formatTime(s.endDate)} · ${s.location}`,
                  seatsLeft: s.status === 'open' ? s.seatsLeft : 0,
                }))}
              />
            ) : (
              <div className="rounded-[6px] bg-ivory-deep p-8">
                <p className="text-ink-soft">Aucune session inter-entreprises n’est programmée. Nous organisons cette formation dans vos locaux, aux dates de votre choix.</p>
                <ButtonLink href={`/devis?formation=${course.slug}`} className="mt-6" arrow>Demander un devis</ButtonLink>
              </div>
            )}
          </div>
        </div>
        <aside className="lg:col-span-4">
          <div className="space-y-5 rounded-[6px] bg-ivory-deep p-6 text-sm lg:sticky lg:top-24">
            <p className="eyebrow">Récapitulatif</p>
            <dl className="space-y-3">
              <div className="flex justify-between gap-4"><dt className="text-ink-soft">Durée</dt><dd className="text-right">{course.duration}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-soft">Tarif</dt><dd className="text-right">{course.priceFrom ? `${formatPrice(course.priceFrom)} HT / participant` : 'Sur devis'}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-soft">Lieu</dt><dd className="text-right">Trappes (78)</dd></div>
            </dl>
            <DemoTag />
            <p className="border-t border-line pt-4 text-xs leading-relaxed text-ink-soft">
              Après votre inscription : e-mail de confirmation, convention de formation au plus tard une semaine avant la session, puis convocation de chaque participant.
            </p>
          </div>
        </aside>
      </div>
    </Container>
  )
}
