import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CourseCard } from '@/components/course/CourseCard'
import { ButtonLink } from '@/components/ui/Button'
import { Container, PageHero, PhotoSlot, Section, SectionHeading } from '@/components/ui/Layout'
import { getPayloadClient } from '@/lib/payload'
import { getCourses, getReferences, getSector } from '@/lib/queries'
import { getRatingsByCourse } from '@/lib/ratings'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sector = await getSector((await params).slug)
  return sector ? { title: `Secteur ${sector.name}`, description: sector.tagline } : {}
}

export default async function SectorPage({ params }: Props) {
  const sector = await getSector((await params).slug)
  if (!sector) notFound()
  const payload = await getPayloadClient()
  const [courses, references, ratings] = await Promise.all([getCourses({ secteur: sector.slug }), getReferences(sector.id), getRatingsByCourse(payload)])

  return (
    <>
      <PageHero eyebrow={`Secteur · ${sector.name}`} title={sector.tagline} intro={sector.intro}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/devis" arrow>Demander un devis</ButtonLink>
          <ButtonLink href={`/formations?secteur=${sector.slug}`} variant="secondary">Formations {sector.name}</ButtonLink>
        </div>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Enjeux" title={`Ce qui compte dans le ${sector.name === 'Luxe' ? 'luxe' : 'BTP'}`} />
            <PhotoSlot label={sector.slug === 'luxe' ? 'Équipe en boutique' : 'Équipe sur chantier'} className="mt-10 hidden aspect-[4/5] lg:flex" />
          </div>
          <ol data-fx-stagger className="divide-y divide-line border-y border-line lg:col-span-7">
            {(sector.challenges ?? []).map((c, i) => (
              <li key={c.id} className="grid gap-3 py-8 sm:grid-cols-[60px_1fr]">
                <span className="font-mono tracking-[-0.04em] text-2xl text-accent">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-2xl">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Section className="border-t border-line">
        <SectionHeading eyebrow="Formations adaptées" title={`Le catalogue pour le ${sector.name === 'Luxe' ? 'luxe' : 'BTP'}`} />
        <ul data-fx-stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => <li key={c.id}><CourseCard course={c} stats={ratings.byCourse.get(c.id)} /></li>)}
        </ul>
      </Section>
      {references.length > 0 && (
        <section className="bg-ivory-deep py-20">
          <Container>
            <p className="fx-reveal eyebrow">Références du secteur</p>
            <ul data-fx-stagger className="mt-8 flex flex-wrap gap-x-10 gap-y-4 font-serif text-3xl text-ink-soft">
              {references.map((r) => <li key={r.id}>{r.name}</li>)}
            </ul>
            <p className="mt-6 text-xs text-ink-mute">Organisations accompagnées par SOS SECOURS, toutes prestations confondues.</p>
          </Container>
        </section>
      )}
    </>
  )
}
