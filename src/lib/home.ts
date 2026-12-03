import 'server-only'

import { getPayloadClient } from './payload'
import { getFeaturedCourses, getReferences, getSectors } from './queries'
import { getOutcomeIndicators, getRatingsByCourse } from './ratings'

export async function getHomeData() {
  const payload = await getPayloadClient()
  const [courses, sectors, references, ratings, outcomes] = await Promise.all([
    getFeaturedCourses(),
    getSectors(),
    getReferences(),
    getRatingsByCourse(payload),
    getOutcomeIndicators(payload),
  ])
  return { courses, sectors, references, ratings, outcomes }
}
