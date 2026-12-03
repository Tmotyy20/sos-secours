import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/jetbrains-mono'

import {
  CourseIndex,
  EditorialHero,
  Principles,
  Proof,
  SectorPair,
  TeamVoice,
  WhereAndContact,
} from '@/components/home/Editorial'
import { getHomeData } from '@/lib/home'
import { getCourses, getUpcomingSessions } from '@/lib/queries'

/**
 * Direction C « Éditoriale »: first reading of design.md, within CLAUDE.md rules. Kept for comparison.
 * Former directions are kept for the presentation: A at /directions/a, B at /directions/b.
 */
export default async function HomeDirectionC() {
  const [{ sectors, references, ratings, outcomes }, courses, sessions] = await Promise.all([
    getHomeData(),
    getCourses(),
    getUpcomingSessions(),
  ])
  return (
    <div className="direction-c">
      <EditorialHero sessions={sessions.filter((s) => s.seatsLeft > 0).slice(0, 4)} />
      <CourseIndex courses={courses.slice(0, 6)} stats={ratings.byCourse} total={courses.length} />
      <SectorPair sectors={sectors} />
      <TeamVoice />
      <Principles />
      <Proof global={ratings.global} outcomes={outcomes} references={references} />
      <WhereAndContact />
    </div>
  )
}
