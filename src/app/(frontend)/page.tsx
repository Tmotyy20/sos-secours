import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/plus-jakarta-sans'

import {
  Courses,
  Manifesto,
  Pillars,
  Reviews,
  Statement,
  Voice,
  WarmFooter,
  WarmHeader,
  WarmHero,
  ZoomScene,
  WhereContact,
} from '@/components/home/warm/Sections'
import { ScrollFx } from '@/components/home/warm/ScrollFx'
import { getHomeData } from '@/lib/home'
import { getUpcomingSessions } from '@/lib/queries'

/**
 * Home page, design test following design.md (« Calme, Clarté & Transmission Humaine »),
 * composition inspired by casamomo.at. Brings its own header and footer.
 * Earlier directions are kept for comparison: A, B and C under /directions.
 */
export default async function HomePage() {
  const [{ ratings, outcomes }, sessions] = await Promise.all([getHomeData(), getUpcomingSessions()])
  return (
    <div className="home-warm">
      <WarmHeader />
      <WarmHero />
      <Manifesto />
      <ZoomScene />
      <Courses sessions={sessions.filter((s) => s.seatsLeft > 0).slice(0, 5)} />
      <Statement />
      <Voice />
      <Pillars />
      <Reviews global={ratings.global} outcomes={outcomes} />
      <WhereContact />
      <WarmFooter />
      <ScrollFx />
    </div>
  )
}
