import Link from 'next/link'

import type { Course } from '@/payload-types'
import { formatPrice } from '@/lib/format'
import { labelOf, MODALITIES, THEMES } from '@/lib/options'
import type { RatingStats } from '@/lib/ratings'

import { ArrowRight } from '../ui/Icons'
import { PhotoSlot } from '../ui/Layout'
import { RatingInline } from './Rating'

export function CourseCard({ course, stats, withPhoto = false }: { course: Course; stats?: RatingStats; withPhoto?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-paper transition-colors duration-300 hover:border-ink">
      {withPhoto && <PhotoSlot label={course.shortTitle ?? course.title} className="aspect-[4/3]" />}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="eyebrow">{labelOf(THEMES, course.theme)}</p>
        <h3 className="mt-4 text-[1.7rem] leading-tight">
          <Link href={`/formations/${course.slug}`} className="after:absolute after:inset-0">
            {course.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{course.summary}</p>
        <div className="mt-auto pt-6">
          <dl className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-soft">
            <div><dt className="sr-only">Durée</dt><dd>{course.duration}</dd></div>
            <div><dt className="sr-only">Modalités</dt><dd>{(course.modalities ?? []).map((m) => labelOf(MODALITIES, m)).join(' · ')}</dd></div>
            <div><dt className="sr-only">Prix</dt><dd>{course.priceFrom ? `Dès ${formatPrice(course.priceFrom)} HT` : 'Sur devis'}</dd></div>
          </dl>
          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            {stats ? <RatingInline stats={stats} /> : <span />}
            <ArrowRight className="size-4 text-ink-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
          </div>
        </div>
      </div>
    </article>
  )
}
