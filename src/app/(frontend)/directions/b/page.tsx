import type { Metadata } from 'next'

import {
  ClosingCta,
  FeaturedCourses,
  HeroB,
  Indicators,
  QualiopiBlock,
  ReferencesStrip,
  SectorEntries,
  WhyUs,
} from '@/components/home/Sections'
import { getHomeData } from '@/lib/home'

export const metadata: Metadata = { title: 'Accueil · direction B (présentation)' }

/** Direction B « Institution »: darker, more editorial. Kept for the client presentation (CLAUDE.md §10). */
export default async function HomeDirectionB() {
  const { courses, sectors, references, ratings, outcomes } = await getHomeData()
  return (
    <div className="theme-classic direction-b">
      <HeroB />
      <Indicators global={ratings.global} outcomes={outcomes} dark />
      <FeaturedCourses courses={courses} stats={ratings.byCourse} />
      <SectorEntries sectors={sectors} dark />
      <WhyUs />
      <ReferencesStrip references={references} />
      <QualiopiBlock />
      <ClosingCta dark />
    </div>
  )
}
