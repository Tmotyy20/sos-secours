import type { Metadata } from 'next'
import Link from 'next/link'

import { QuoteForm } from '@/components/forms/QuoteForm'
import { Container, PageHero } from '@/components/ui/Layout'
import { getCourses } from '@/lib/queries'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Demander un devis' }

type Props = { searchParams: Promise<{ formation?: string }> }

export default async function QuotePage({ searchParams }: Props) {
  const { formation } = await searchParams
  const courses = await getCourses()
  const selected = courses.find((c) => c.slug === formation)
  return (
    <>
      <PageHero
        eyebrow="Devis"
        title={selected ? <>Devis : {selected.shortTitle ?? selected.title}</> : 'Demander un devis'}
        intro="Quelques informations suffisent : nous revenons vers vous sous 24 h ouvrées avec une proposition adaptée."
      />
      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <QuoteForm type="formation" courses={courses.map((c) => ({ slug: c.slug, title: c.title }))} defaultCourse={selected?.slug} />
        </div>
        <aside data-fx-stagger className="space-y-8 text-sm text-ink-soft lg:col-span-4">
          <div className="border-t border-ink pt-6">
            <p className="tracking-[-0.03em] text-2xl text-ink">Un besoin plus large ?</p>
            <p className="mt-3">Journée sécurité, postes de secours, création pédagogique : composez un dispositif complet.</p>
            <Link href="/sur-mesure" className="link-underline mt-4 inline-block text-ink">Formation sur mesure</Link>
          </div>
          <div className="border-t border-line pt-6">
            <p className="font-medium text-ink">Par téléphone</p>
            <p className="mt-2"><a href={`tel:${SITE.phoneHref}`} className="link-underline">{SITE.phone}</a><br />{SITE.hours}</p>
          </div>
        </aside>
      </Container>
    </>
  )
}
