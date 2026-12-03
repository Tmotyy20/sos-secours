import 'server-only'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

import type { Course, QuoteRequest, Registration, Session } from '@/payload-types'

import { getPayloadClient } from './payload'
import { getUpcomingSessions } from './queries'
import { getOutcomeIndicators, getRatingsByCourse } from './ratings'

/** Dashboard access: any logged-in back-office user (MFA planned after the POC). */
export async function requireStaff(next = '/dashboard') {
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) redirect(`/admin/login?redirect=${encodeURIComponent(next)}`)
  return { payload, user }
}

const idOf = (v: number | { id: number } | null | undefined) => (v == null ? null : typeof v === 'object' ? v.id : v)

export async function getDashboardData() {
  const { payload, user } = await requireStaff()
  const [quotes, registrations, courses, upcoming, ratings, outcomes, completed] = await Promise.all([
    payload.find({ collection: 'quote-requests', pagination: false, depth: 1, sort: '-createdAt' }).then((r) => r.docs),
    payload.find({ collection: 'registrations', pagination: false, depth: 0, sort: '-createdAt' }).then((r) => r.docs),
    payload.find({ collection: 'courses', pagination: false, depth: 0, sort: 'order' }).then((r) => r.docs),
    getUpcomingSessions(),
    getRatingsByCourse(payload),
    getOutcomeIndicators(payload),
    payload
      .find({ collection: 'sessions', where: { status: { equals: 'completed' } }, sort: '-startDate', pagination: false, depth: 1 })
      .then((r) => r.docs),
  ])

  const courseName = new Map(courses.map((c) => [c.id, c.shortTitle || c.title]))
  const count = <T,>(rows: T[], key: (r: T) => string | null | undefined) => {
    const m = new Map<string, number>()
    rows.forEach((r) => {
      const k = key(r) ?? '—'
      m.set(k, (m.get(k) ?? 0) + 1)
    })
    return m
  }

  // Outcomes per course (success / completion), from completed sessions
  const outcomeByCourse = new Map<number, { attendees: number; completers: number; assessed: number; passed: number }>()
  for (const s of completed) {
    const id = idOf(s.course)!
    const o = outcomeByCourse.get(id) ?? { attendees: 0, completers: 0, assessed: 0, passed: 0 }
    o.attendees += s.attendees ?? 0
    o.completers += s.completers ?? 0
    o.assessed += s.assessed ?? 0
    o.passed += s.passed ?? 0
    outcomeByCourse.set(id, o)
  }

  return {
    user,
    quotes,
    registrations,
    courses,
    courseName,
    upcoming,
    ratings,
    outcomes,
    outcomeByCourse,
    pendingEvaluations: completed.filter((s) => !s.evaluationsSentAt),
    quotesByStatus: count(quotes, (q) => q.status),
    quotesByType: count(quotes, (q) => q.type),
    quotesBySector: count(quotes, (q) => q.sector),
    registrationsByStatus: count(registrations, (r) => r.status),
    registrationsByCourse: count(registrations, (r) => courseName.get(idOf(r.course)!)),
    registrationsBySector: count(registrations, (r) => r.sector),
  }
}

export type DashboardData = Awaited<ReturnType<typeof getDashboardData>>

/* ---------------------------------------------------------------- CSV */
const cell = (v: unknown) => {
  const s = v == null ? '' : String(v)
  // Neutralise spreadsheet formulas and quote every cell
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
  return `"${safe.replace(/"/g, '""')}"`
}
export const toCsv = (rows: unknown[][]) => '﻿' + rows.map((r) => r.map(cell).join(';')).join('\r\n')

export function quotesCsv(quotes: QuoteRequest[]) {
  return toCsv([
    ['Date', 'Type', 'Statut', 'Entreprise', 'Secteur', 'Contact', 'E-mail', 'Téléphone', 'Formation', 'Participants', 'Message', 'Démo'],
    ...quotes.map((q) => [
      q.createdAt.slice(0, 10),
      q.type,
      q.status,
      q.company,
      q.sector,
      q.contactName,
      q.email,
      q.phone,
      typeof q.course === 'object' && q.course ? (q.course as Course).title : '',
      q.participants,
      q.message,
      q.isDemo ? 'oui' : 'non',
    ]),
  ])
}

export function registrationsCsv(rows: Registration[], courseName: Map<number, string>, sessions: Map<number, Session>) {
  return toCsv([
    ['Date', 'Statut', 'Formation', 'Session', 'Entreprise', 'Secteur', 'Contact', 'E-mail', 'Participants', 'Besoins d’adaptation', 'Démo'],
    ...rows.map((r) => [
      r.createdAt.slice(0, 10),
      r.status,
      courseName.get(idOf(r.course)!),
      sessions.get(idOf(r.session)!)?.startDate.slice(0, 10),
      r.company,
      r.sector,
      r.contactName,
      r.contactEmail,
      r.participants?.length ?? 0,
      r.adaptationNeeds ? 'oui' : 'non',
      r.isDemo ? 'oui' : 'non',
    ]),
  ])
}
