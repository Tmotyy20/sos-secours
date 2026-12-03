import 'server-only'

import type { Payload } from 'payload'

/** Minimum number of answers before a course rating is shown (CLAUDE.md §6, proposal). */
export const RATING_THRESHOLD = 5

/** Indicators cover a rolling 12-month window ending today. */
export const ratingPeriod = (now = new Date()) => {
  const from = new Date(now)
  from.setFullYear(from.getFullYear() - 1)
  return { from, to: now }
}

export type CriteriaScores = { trainer: number; content: number; means: number }

export type RatingStats = {
  /** Mean of the three criteria, out of 5 (null when no answer). */
  average: number | null
  criteria: CriteriaScores | null
  responses: number
  invitations: number
  responseRate: number | null
  period: { from: Date; to: Date }
  /** True when there are enough answers to publish the rating. */
  publishable: boolean
}

type EvaluationRow = {
  status: string
  trainer?: number | null
  content?: number | null
  means?: number | null
  course: number | { id: number }
}

const courseIdOf = (e: EvaluationRow) => (typeof e.course === 'object' ? e.course.id : e.course)

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length

export function computeStats(rows: EvaluationRow[], period = ratingPeriod()): RatingStats {
  const done = rows.filter(
    (r) => r.status === 'completed' && r.trainer != null && r.content != null && r.means != null,
  )
  const criteria = done.length
    ? {
        trainer: mean(done.map((r) => r.trainer as number)),
        content: mean(done.map((r) => r.content as number)),
        means: mean(done.map((r) => r.means as number)),
      }
    : null
  return {
    average: criteria ? (criteria.trainer + criteria.content + criteria.means) / 3 : null,
    criteria,
    responses: done.length,
    invitations: rows.length,
    responseRate: rows.length ? done.length / rows.length : null,
    period,
    publishable: done.length >= RATING_THRESHOLD,
  }
}

/** Evaluations sent during the period (an invitation counts in the period it was sent). */
async function evaluationsInPeriod(payload: Payload, courseId?: number) {
  const period = ratingPeriod()
  const { docs } = await payload.find({
    collection: 'evaluations',
    where: {
      and: [
        { sentAt: { greater_than_equal: period.from.toISOString() } },
        { sentAt: { less_than_equal: period.to.toISOString() } },
        ...(courseId ? [{ course: { equals: courseId } }] : []),
      ],
    },
    depth: 0,
    pagination: false,
    select: { status: true, trainer: true, content: true, means: true, course: true },
  })
  return { docs: docs as unknown as EvaluationRow[], period }
}

export async function getCourseRating(payload: Payload, courseId: number) {
  const { docs, period } = await evaluationsInPeriod(payload, courseId)
  return computeStats(docs, period)
}

export async function getRatingsByCourse(payload: Payload) {
  const { docs, period } = await evaluationsInPeriod(payload)
  const byCourse = new Map<number, EvaluationRow[]>()
  for (const d of docs) {
    const id = courseIdOf(d)
    byCourse.set(id, [...(byCourse.get(id) ?? []), d])
  }
  return {
    global: computeStats(docs, period),
    byCourse: new Map([...byCourse].map(([id, rows]) => [id, computeStats(rows, period)])),
  }
}

/** Completion and success rates, from the results entered on completed sessions. */
export async function getOutcomeIndicators(payload: Payload, courseId?: number) {
  const period = ratingPeriod()
  const { docs } = await payload.find({
    collection: 'sessions',
    where: {
      and: [
        { status: { equals: 'completed' } },
        { endDate: { greater_than_equal: period.from.toISOString() } },
        ...(courseId ? [{ course: { equals: courseId } }] : []),
      ],
    },
    depth: 0,
    pagination: false,
    select: { attendees: true, completers: true, assessed: true, passed: true },
  })
  const sum = (k: 'attendees' | 'completers' | 'assessed' | 'passed') =>
    docs.reduce((acc, d) => acc + (d[k] ?? 0), 0)
  const attendees = sum('attendees')
  const assessed = sum('assessed')
  return {
    sessions: docs.length,
    attendees,
    completionRate: attendees ? sum('completers') / attendees : null,
    assessed,
    successRate: assessed ? sum('passed') / assessed : null,
    period,
  }
}
