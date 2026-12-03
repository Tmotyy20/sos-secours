import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { Logo } from '@/components/Logo'
import { buttonClass } from '@/components/ui/Button'
import { DemoTag } from '@/components/ui/Layout'
import { getDashboardData } from '@/lib/dashboard'
import { formatDate, formatPercent, formatScore, formatShortDate } from '@/lib/format'
import { labelOf, QUOTE_STATUSES, QUOTE_TYPES, REGISTRATION_STATUSES, SECTOR_CHOICES } from '@/lib/options'
import { RATING_THRESHOLD } from '@/lib/ratings'

import { sendEvaluations } from './actions'

export const metadata: Metadata = { title: 'Vue d’ensemble' }

const Card = ({ title, children, action, id }: { title: string; children: ReactNode; action?: ReactNode; id?: string }) => (
  <section id={id} className="scroll-mt-24 border border-line bg-ivory p-5 sm:p-7">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      {action}
    </div>
    {children}
  </section>
)

const Bars = ({ rows, labels }: { rows: Map<string, number>; labels?: readonly { value: string; label: string }[] }) => {
  const max = Math.max(1, ...rows.values())
  return (
    <ul className="space-y-2.5 text-sm">
      {[...rows.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => (
        <li key={k} className="grid grid-cols-[minmax(0,9rem)_1fr_2rem] items-center gap-3">
          <span className="truncate text-ink-soft">{labels ? labelOf(labels, k) || 'Non renseigné' : k}</span>
          <span className="h-2 bg-line"><span className="block h-2 bg-ink" style={{ width: `${(v / max) * 100}%` }} /></span>
          <span className="text-right font-medium tabular-nums">{v}</span>
        </li>
      ))}
    </ul>
  )
}

const StatusPill = ({ status, options }: { status: string; options: readonly { value: string; label: string }[] }) => {
  const tone: Record<string, string> = {
    new: 'bg-accent text-ivory',
    'in-progress': 'bg-ink-soft text-ivory',
    sent: 'border border-ink text-ink',
    won: 'bg-success text-ivory',
    confirmed: 'bg-success text-ivory',
    lost: 'bg-line text-ink-soft',
    cancelled: 'bg-line text-ink-soft',
  }
  return <span className={`inline-block px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${tone[status] ?? ''}`}>{labelOf(options, status)}</span>
}

export default async function DashboardPage() {
  const d = await getDashboardData()
  const newQuotes = d.quotesByStatus.get('new') ?? 0
  const newRegs = d.registrationsByStatus.get('new') ?? 0
  const seats = d.upcoming.reduce((a, s) => a + s.capacity, 0)
  const booked = d.upcoming.reduce((a, s) => a + Math.min(s.capacity, s.booked), 0)
  const g = d.ratings.global

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden text-xs tracking-[0.18em] text-ink-soft uppercase sm:inline">Tableau de bord</span>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/admin" className="link-underline">Back-office</Link>
            <Link href="/" className="link-underline">Site</Link>
          </nav>
        </div>
        <nav aria-label="Sections" className="mx-auto max-w-[1400px] overflow-x-auto px-4 pb-3 text-[13px] sm:px-8">
          <ul className="flex gap-5 whitespace-nowrap text-ink-soft">
            {[['#devis', 'Devis'], ['#inscriptions', 'Inscriptions'], ['#sessions', 'Remplissage'], ['#satisfaction', 'Satisfaction'], ['#evaluations', 'Évaluations']].map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-ink">{l}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Bonjour {d.user.name || d.user.email}</p>
            <h1 className="mt-2 text-4xl sm:text-5xl">Vue d’ensemble</h1>
          </div>
          <DemoTag />
        </div>

        <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
          {[
            ['Devis à traiter', String(newQuotes), `${d.quotes.length} demandes au total`],
            ['Inscriptions à traiter', String(newRegs), `${d.registrations.length} inscriptions au total`],
            ['Remplissage des sessions', seats ? formatPercent(booked / seats) : '—', `${booked} places réservées sur ${seats}`],
            ['Satisfaction (12 mois)', g.average != null ? `${formatScore(g.average)} / 5` : '—', `${g.responses} réponses · ${g.responseRate != null ? formatPercent(g.responseRate) : '—'}`],
          ].map(([k, v, n]) => (
            <div key={k} className="bg-ivory p-5 sm:p-6">
              <dt className="text-sm text-ink-soft">{k}</dt>
              <dd className="mt-2 font-serif text-4xl leading-none" data-testid={`kpi-${k}`}>{v}</dd>
              <p className="mt-2 text-xs text-ink-mute">{n}</p>
            </div>
          ))}
        </dl>

        {/* ---------------- Quotes ---------------- */}
        <Card id="devis" title="Demandes de devis" action={<a href="/dashboard/export/devis.csv" className={buttonClass('secondary', 'px-4! py-2!')}>Export CSV</a>}>
          <div className="grid gap-8 lg:grid-cols-3">
            <div><p className="eyebrow mb-3">Par statut</p><Bars rows={d.quotesByStatus} labels={QUOTE_STATUSES} /></div>
            <div><p className="eyebrow mb-3">Par type</p><Bars rows={d.quotesByType} labels={QUOTE_TYPES} /></div>
            <div><p className="eyebrow mb-3">Par secteur</p><Bars rows={d.quotesBySector} labels={SECTOR_CHOICES} /></div>
          </div>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm" data-testid="quotes-table">
              <thead><tr className="border-b border-ink"><th className="py-2 pr-3 font-medium">Date</th><th className="py-2 pr-3 font-medium">Entreprise</th><th className="py-2 pr-3 font-medium">Type</th><th className="py-2 pr-3 font-medium">Objet</th><th className="py-2 pr-3 font-medium">Statut</th><th className="py-2" /></tr></thead>
              <tbody className="divide-y divide-line">
                {d.quotes.slice(0, 12).map((q) => (
                  <tr key={q.id}>
                    <td className="py-2.5 pr-3 whitespace-nowrap text-ink-soft">{formatShortDate(q.createdAt)}</td>
                    <td className="py-2.5 pr-3">{q.company}<span className="block text-xs text-ink-mute">{q.contactName}</span></td>
                    <td className="py-2.5 pr-3">{labelOf(QUOTE_TYPES, q.type)}</td>
                    <td className="max-w-[260px] truncate py-2.5 pr-3 text-ink-soft">
                      {typeof q.course === 'object' && q.course ? q.course.title : q.items?.length ? `${q.items.length} produit(s)` : q.message ?? '—'}
                    </td>
                    <td className="py-2.5 pr-3"><StatusPill status={q.status} options={QUOTE_STATUSES} /></td>
                    <td className="py-2.5 text-right"><Link href={`/admin/collections/quote-requests/${q.id}`} className="link-underline text-xs">Traiter</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* ---------------- Registrations ---------------- */}
        <Card id="inscriptions" title="Inscriptions" action={<a href="/dashboard/export/inscriptions.csv" className={buttonClass('secondary', 'px-4! py-2!')}>Export CSV</a>}>
          <div className="grid gap-8 lg:grid-cols-3">
            <div><p className="eyebrow mb-3">Par statut</p><Bars rows={d.registrationsByStatus} labels={REGISTRATION_STATUSES} /></div>
            <div><p className="eyebrow mb-3">Par formation</p><Bars rows={d.registrationsByCourse} /></div>
            <div><p className="eyebrow mb-3">Par secteur</p><Bars rows={d.registrationsBySector} labels={SECTOR_CHOICES} /></div>
          </div>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm" data-testid="registrations-table">
              <thead><tr className="border-b border-ink"><th className="py-2 pr-3 font-medium">Date</th><th className="py-2 pr-3 font-medium">Entreprise</th><th className="py-2 pr-3 font-medium">Formation</th><th className="py-2 pr-3 font-medium">Participants</th><th className="py-2 pr-3 font-medium">Statut</th><th className="py-2" /></tr></thead>
              <tbody className="divide-y divide-line">
                {d.registrations.slice(0, 10).map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-3 whitespace-nowrap text-ink-soft">{formatShortDate(r.createdAt)}</td>
                    <td className="py-2.5 pr-3">{r.company}<span className="block text-xs text-ink-mute">{r.contactName}{r.adaptationNeeds ? ' · besoin d’adaptation' : ''}</span></td>
                    <td className="py-2.5 pr-3">{d.courseName.get(typeof r.course === 'object' ? r.course.id : r.course)}</td>
                    <td className="py-2.5 pr-3 tabular-nums">{r.participants?.length ?? 0}</td>
                    <td className="py-2.5 pr-3"><StatusPill status={r.status} options={REGISTRATION_STATUSES} /></td>
                    <td className="py-2.5 text-right"><Link href={`/admin/collections/registrations/${r.id}`} className="link-underline text-xs">Traiter</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* ---------------- Session fill ---------------- */}
        <Card id="sessions" title="Remplissage des sessions à venir">
          <ul className="divide-y divide-line" data-testid="sessions-fill">
            {d.upcoming.map((s) => {
              const ratio = Math.min(1, s.booked / s.capacity)
              const courseId = typeof s.course === 'object' ? s.course.id : s.course
              return (
                <li key={s.id} className="grid gap-2 py-3 text-sm sm:grid-cols-[minmax(0,16rem)_8rem_1fr_6rem] sm:items-center sm:gap-4">
                  <span className="font-medium">{d.courseName.get(courseId)}</span>
                  <span className="text-ink-soft">{formatShortDate(s.startDate)}</span>
                  <span className="h-2 bg-line"><span className={`block h-2 ${ratio >= 0.8 ? 'bg-accent' : 'bg-ink'}`} style={{ width: `${ratio * 100}%` }} /></span>
                  <span className="tabular-nums sm:text-right">{s.booked} / {s.capacity}</span>
                </li>
              )
            })}
          </ul>
        </Card>

        {/* ---------------- Satisfaction ---------------- */}
        <Card id="satisfaction" title="Satisfaction et résultats par formation" action={<a href="/dashboard/export/qualite.csv" className={buttonClass('secondary', 'px-4! py-2!')}>Export CSV</a>}>
          <p className="-mt-2 mb-4 text-xs text-ink-soft">Période : du {formatDate(g.period.from)} au {formatDate(g.period.to)}. Calcul automatique, seuil de publication : {RATING_THRESHOLD} réponses.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm" data-testid="satisfaction-table">
              <thead><tr className="border-b border-ink"><th className="py-2 pr-3 font-medium">Formation</th><th className="py-2 pr-3 font-medium">Note</th><th className="py-2 pr-3 font-medium">Formateur</th><th className="py-2 pr-3 font-medium">Contenu</th><th className="py-2 pr-3 font-medium">Moyens</th><th className="py-2 pr-3 font-medium">Réponses</th><th className="py-2 pr-3 font-medium">Taux de réponse</th><th className="py-2 pr-3 font-medium">Réussite</th><th className="py-2 font-medium">Accomplissement</th></tr></thead>
              <tbody className="divide-y divide-line">
                {d.courses.map((c) => {
                  const s = d.ratings.byCourse.get(c.id)
                  const o = d.outcomeByCourse.get(c.id)
                  return (
                    <tr key={c.id}>
                      <td className="py-2.5 pr-3">{c.shortTitle || c.title}</td>
                      <td className="py-2.5 pr-3 font-medium">{s?.average != null ? formatScore(s.average) : '—'}{s && !s.publishable && s.responses > 0 && <span className="ml-1 text-xs font-normal text-ink-mute">(non publiée)</span>}</td>
                      <td className="py-2.5 pr-3">{s?.criteria ? formatScore(s.criteria.trainer) : '—'}</td>
                      <td className="py-2.5 pr-3">{s?.criteria ? formatScore(s.criteria.content) : '—'}</td>
                      <td className="py-2.5 pr-3">{s?.criteria ? formatScore(s.criteria.means) : '—'}</td>
                      <td className="py-2.5 pr-3 tabular-nums">{s?.responses ?? 0} / {s?.invitations ?? 0}</td>
                      <td className="py-2.5 pr-3">{s?.responseRate != null ? formatPercent(s.responseRate) : '—'}</td>
                      <td className="py-2.5 pr-3">{o?.assessed ? formatPercent(o.passed / o.assessed) : '—'}</td>
                      <td className="py-2.5">{o?.attendees ? formatPercent(o.completers / o.attendees) : '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* ---------------- Evaluations to send ---------------- */}
        <Card id="evaluations" title="Sessions réalisées : évaluations">
          {d.pendingEvaluations.length ? (
            <ul className="divide-y divide-line">
              {d.pendingEvaluations.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                  <span>{s.label}</span>
                  <form action={sendEvaluations}>
                    <input type="hidden" name="session" value={s.id} />
                    <button type="submit" className={buttonClass('primary', 'px-4! py-2!')}>Envoyer les liens d’évaluation</button>
                  </form>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-soft">Toutes les sessions réalisées ont reçu leurs liens d’évaluation.</p>
          )}
          <p className="mt-4 text-xs text-ink-mute">Un lien unique par participant, utilisable une seule fois. Les e-mails partent vers le serveur de test (Mailpit).</p>
        </Card>
      </main>
    </div>
  )
}
