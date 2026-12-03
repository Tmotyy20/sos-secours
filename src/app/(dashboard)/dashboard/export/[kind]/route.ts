import { getPayloadClient } from '@/lib/payload'
import { quotesCsv, registrationsCsv, toCsv } from '@/lib/dashboard'
import { getRatingsByCourse } from '@/lib/ratings'

export const dynamic = 'force-dynamic'

/** CSV exports, staff only. Semicolon-separated, UTF-8 with BOM (opens cleanly in Excel FR). */
export async function GET(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: request.headers })
  if (!user) return new Response('Accès réservé', { status: 401 })

  const { kind } = await params
  let csv: string
  if (kind === 'devis.csv') {
    const { docs } = await payload.find({ collection: 'quote-requests', pagination: false, depth: 1, sort: '-createdAt' })
    csv = quotesCsv(docs)
  } else if (kind === 'inscriptions.csv') {
    const [{ docs }, { docs: courses }, { docs: sessions }] = await Promise.all([
      payload.find({ collection: 'registrations', pagination: false, depth: 0, sort: '-createdAt' }),
      payload.find({ collection: 'courses', pagination: false, depth: 0 }),
      payload.find({ collection: 'sessions', pagination: false, depth: 0 }),
    ])
    csv = registrationsCsv(docs, new Map(courses.map((c) => [c.id, c.title])), new Map(sessions.map((s) => [s.id, s])))
  } else if (kind === 'qualite.csv') {
    const [{ docs: courses }, ratings] = await Promise.all([
      payload.find({ collection: 'courses', pagination: false, depth: 0, sort: 'order' }),
      getRatingsByCourse(payload),
    ])
    csv = toCsv([
      ['Formation', 'Note moyenne /5', 'Formateur', 'Contenu', 'Moyens', 'Réponses', 'Participants interrogés', 'Taux de réponse', 'Période début', 'Période fin'],
      ...courses.map((c) => {
        const s = ratings.byCourse.get(c.id)
        const n = (v: number | null | undefined) => (v == null ? '' : v.toFixed(2).replace('.', ','))
        return [c.title, n(s?.average), n(s?.criteria?.trainer), n(s?.criteria?.content), n(s?.criteria?.means), s?.responses ?? 0, s?.invitations ?? 0, s?.responseRate != null ? `${(s.responseRate * 100).toFixed(1).replace('.', ',')} %` : '', ratings.global.period.from.toISOString().slice(0, 10), ratings.global.period.to.toISOString().slice(0, 10)]
      }),
    ])
  } else {
    return new Response('Export inconnu', { status: 404 })
  }
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="sos-secours-${kind.replace('.csv', '')}-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
