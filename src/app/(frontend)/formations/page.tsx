import type { Metadata } from 'next'
import Link from 'next/link'

import { CourseCard } from '@/components/course/CourseCard'
import { Container, PageHero } from '@/components/ui/Layout'
import { MODALITIES, THEMES } from '@/lib/options'
import { getPayloadClient } from '@/lib/payload'
import { getCourses, getSectors, type CourseFilters } from '@/lib/queries'
import { getRatingsByCourse } from '@/lib/ratings'

export const metadata: Metadata = {
  title: 'Formations',
  description: 'Catalogue des formations SOS SECOURS : secourisme, incendie, risque électrique, réalité virtuelle.',
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined

export default async function CataloguePage({ searchParams }: Props) {
  const sp = await searchParams
  const filters: CourseFilters = { theme: one(sp.theme), secteur: one(sp.secteur), modalite: one(sp.modalite) }
  const payload = await getPayloadClient()
  const [courses, sectors, ratings] = await Promise.all([getCourses(filters), getSectors(), getRatingsByCourse(payload)])

  const groups: { key: keyof CourseFilters; label: string; options: { value: string; label: string }[] }[] = [
    { key: 'theme', label: 'Thème', options: [...THEMES] },
    { key: 'secteur', label: 'Secteur', options: sectors.map((s) => ({ value: s.slug, label: s.name })) },
    { key: 'modalite', label: 'Modalité', options: [...MODALITIES] },
  ]

  const hrefWith = (key: keyof CourseFilters, value?: string) => {
    const next = new URLSearchParams()
    for (const [k, v] of Object.entries({ ...filters, [key]: value })) if (v) next.set(k, v)
    const qs = next.toString()
    return qs ? `/formations?${qs}` : '/formations'
  }
  const active = Object.values(filters).some(Boolean)

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="Formations"
        intro="Secourisme, incendie, risque électrique, réalité virtuelle. En inter-entreprises à Trappes ou dans vos locaux, adaptées à votre environnement."
      />
      <Container className="py-12 sm:py-16">
        <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-3" role="group" aria-label="Filtres">
          {groups.map((g) => (
            <div key={g.key}>
              <p className="eyebrow mb-3">{g.label}</p>
              <ul className="flex flex-wrap gap-2">
                <li>
                  <Link href={hrefWith(g.key, undefined)} aria-current={!filters[g.key] ? 'true' : undefined} className="inline-block rounded-full border border-line px-3.5 py-2 text-sm transition-colors hover:border-ink aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-ivory">
                    Tous
                  </Link>
                </li>
                {g.options.map((o) => (
                  <li key={o.value}>
                    <Link
                      href={hrefWith(g.key, filters[g.key] === o.value ? undefined : o.value)}
                      aria-current={filters[g.key] === o.value ? 'true' : undefined}
                      className="inline-block rounded-full border border-line px-3.5 py-2 text-sm transition-colors hover:border-ink aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-ivory"
                    >
                      {o.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between text-sm text-ink-soft" aria-live="polite">
          <p data-testid="course-count" data-count={courses.length}>{courses.length} formation{courses.length > 1 ? 's' : ''}</p>
          {active && <Link href="/formations" className="link-underline">Réinitialiser les filtres</Link>}
        </div>

        {courses.length ? (
          <ul data-fx-stagger className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <li key={c.id}><CourseCard course={c} stats={ratings.byCourse.get(c.id)} /></li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-[6px] bg-ivory-deep p-8 text-ink-soft">
            Aucune formation ne correspond à ces critères. <Link href="/formations" className="link-underline">Voir tout le catalogue</Link> ou{' '}
            <Link href="/sur-mesure" className="link-underline">concevoir une formation sur mesure</Link>.
          </p>
        )}
      </Container>
    </>
  )
}
