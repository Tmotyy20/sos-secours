import type { Metadata } from 'next'

import {
  ClosingCta,
  FeaturedCourses,
  HeroA,
  Indicators,
  QualiopiBlock,
  ReferencesStrip,
  SectorEntries,
  WhyUs,
} from '@/components/home/Sections'
import { getHomeData } from '@/lib/home'

export const metadata: Metadata = { title: 'Accueil · direction A (présentation)' }

/** Direction A « Maison »: former home page, kept for the client presentation. */
export default async function HomeDirectionA() {
  const { courses, sectors, references, ratings, outcomes } = await getHomeData()
  return (
    <div className="theme-classic">
      <HeroA />
      <SectorEntries sectors={sectors} />
      <FeaturedCourses courses={courses} stats={ratings.byCourse} />
      <Indicators global={ratings.global} outcomes={outcomes} />
      <WhyUs />
      <ReferencesStrip references={references} />
      <QualiopiBlock />
      <ClosingCta />
    </div>
  )
}
