import 'server-only'

import type { Where } from 'payload'

import type { Course, Reference, Sector, Session } from '@/payload-types'

import { getPayloadClient } from './payload'

export type CourseFilters = { theme?: string; secteur?: string; modalite?: string }

export async function getCourses(filters: CourseFilters = {}) {
  const payload = await getPayloadClient()
  const and: Where[] = []
  if (filters.theme) and.push({ theme: { equals: filters.theme } })
  if (filters.modalite) and.push({ modalities: { contains: filters.modalite } })
  if (filters.secteur) {
    const sector = await getSector(filters.secteur)
    if (!sector) return []
    and.push({ sectors: { contains: sector.id } })
  }
  const { docs } = await payload.find({ collection: 'courses', where: and.length ? { and } : undefined, sort: 'order', pagination: false, depth: 1 })
  return docs
}

export async function getFeaturedCourses() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'courses', where: { featured: { equals: true } }, sort: 'order', limit: 3, depth: 1 })
  return docs
}

export async function getCourse(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'courses', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
  return docs[0] ?? null
}

export async function getSectors() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'sectors', sort: 'order', pagination: false })
  return docs
}

export async function getSector(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'sectors', where: { slug: { equals: slug } }, limit: 1 })
  return (docs[0] as Sector | undefined) ?? null
}

export async function getReferences(sectorId?: number) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'references',
    where: sectorId ? { sectors: { contains: sectorId } } : undefined,
    sort: 'order',
    pagination: false,
    depth: 0,
  })
  return docs as Reference[]
}

export type SessionWithSeats = Session & { seatsLeft: number; booked: number }

/** Seats booked = participants of registrations that are not cancelled. */
async function withSeats(sessions: Session[]): Promise<SessionWithSeats[]> {
  if (!sessions.length) return []
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'registrations',
    where: { and: [{ session: { in: sessions.map((s) => s.id) } }, { status: { not_equals: 'cancelled' } }] },
    pagination: false,
    depth: 0,
    select: { session: true, participants: true },
  })
  const booked = new Map<number, number>()
  for (const r of docs) {
    const id = typeof r.session === 'object' ? r.session.id : r.session
    booked.set(id, (booked.get(id) ?? 0) + (r.participants?.length ?? 0))
  }
  return sessions.map((s) => {
    const b = booked.get(s.id) ?? 0
    return { ...s, booked: b, seatsLeft: Math.max(0, s.capacity - b) }
  })
}

export async function getUpcomingSessions(courseId?: number) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'sessions',
    where: {
      and: [
        { status: { not_equals: 'completed' } },
        { startDate: { greater_than: new Date().toISOString() } },
        ...(courseId ? [{ course: { equals: courseId } }] : []),
      ],
    },
    sort: 'startDate',
    pagination: false,
    depth: courseId ? 0 : 1,
  })
  return withSeats(docs)
}

export async function getSession(id: number) {
  const payload = await getPayloadClient()
  try {
    const session = await payload.findByID({ collection: 'sessions', id, depth: 1 })
    return (await withSeats([session]))[0]
  } catch {
    return null
  }
}

export const sectorsOf = (course: Course) => (course.sectors ?? []).filter((s): s is Sector => typeof s === 'object')
