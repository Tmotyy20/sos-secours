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

/** Home page, direction A « Maison » (retained). Direction B is kept at /directions/b. */
export default async function HomePage() {
  const { courses, sectors, references, ratings, outcomes } = await getHomeData()
  return (
    <>
      <HeroA />
      <SectorEntries sectors={sectors} />
      <FeaturedCourses courses={courses} stats={ratings.byCourse} />
      <Indicators global={ratings.global} outcomes={outcomes} />
      <WhyUs />
      <ReferencesStrip references={references} />
      <QualiopiBlock />
      <ClosingCta />
    </>
  )
}
