import Link from 'next/link'
import type { ReactNode } from 'react'

import type { Course } from '@/payload-types'
import { formatPrice } from '@/lib/format'
import { labelOf, MODALITIES, THEMES } from '@/lib/options'
import type { RatingStats } from '@/lib/ratings'

import { Circles, Defibrillator, HeartPulse, Sun } from '../home/warm/Illustrations'
import { RatingInline } from './Rating'

/** One colour and one line illustration per theme (design.md: editorial course sheets). */
const PANELS = {
  secourisme: { panel: 'bg-(--w-accent) text-(--w-linen)', Icon: HeartPulse },
  incendie: { panel: 'bg-[#2e3238] text-[#ff8a4c]', Icon: Sun },
  electrique: { panel: 'bg-(--w-sage) text-[#c3c7cd]', Icon: Defibrillator },
  innovation: { panel: 'bg-[#e6e8eb] text-(--w-dark)', Icon: Circles },
} as const

const Chip = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center rounded-full bg-ink/[0.07] px-2.5 py-1 font-mono text-[11px] leading-none tracking-tight text-ink/80">{children}</span>
)

export function CourseCard({ course, stats }: { course: Course; stats?: RatingStats; withPhoto?: boolean }) {
  const { panel, Icon } = PANELS[course.theme as keyof typeof PANELS] ?? PANELS.secourisme
  const modalities = (course.modalities ?? []).map((m) => (m === 'inter' ? 'Inter' : m === 'intra' ? 'Intra' : labelOf(MODALITIES, m)))
  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[6px] ${panel}`}>
        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_70%_at_70%_20%,rgba(255,255,255,0.14),transparent_70%)]" />
          <Icon className="relative w-[34%] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-3" />
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-black/15 px-2.5 py-1 font-mono text-[11px] leading-none">{labelOf(THEMES, course.theme)}</span>
        <span aria-hidden className="absolute right-4 bottom-4 flex size-10 translate-y-3 items-center justify-center rounded-full bg-(--w-linen) text-(--w-dark) opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">↗</span>
      </div>
      <h3 className="mt-4 text-[1.35rem] leading-tight tracking-[-0.02em]">
        <Link href={`/formations/${course.slug}`} className="underline-offset-[6px] group-hover:underline after:absolute after:inset-0">
          {course.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-soft">{course.summary}</p>
      <div className="mt-auto pt-4">
        <dl className="flex flex-wrap gap-1.5">
          <div><dt className="sr-only">Durée</dt><dd><Chip>{course.duration}</Chip></dd></div>
          {modalities.length > 0 && <div><dt className="sr-only">Modalités</dt><dd><Chip>{modalities.join(' · ')}</Chip></dd></div>}
          <div><dt className="sr-only">Prix</dt><dd><Chip>{course.priceFrom ? `Dès ${formatPrice(course.priceFrom)} HT` : 'Sur devis'}</Chip></dd></div>
        </dl>
        {stats && <div className="mt-3"><RatingInline stats={stats} /></div>}
      </div>
    </article>
  )
}
