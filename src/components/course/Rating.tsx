import Link from 'next/link'

import { formatDate, formatPercent, formatScore } from '@/lib/format'
import { RATING_THRESHOLD, type RatingStats } from '@/lib/ratings'

import { StarIcon } from '../ui/Icons'

/** Compact rating for cards. */
export function RatingInline({ stats }: { stats: RatingStats }) {
  if (!stats.publishable || stats.average == null) {
    return <span className="text-xs text-ink-mute">Note publiée à partir de {RATING_THRESHOLD} réponses</span>
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <StarIcon className="size-3.5 text-accent" />
      <span className="font-medium">{formatScore(stats.average)}</span>
      <span className="text-ink-mute">/ 5 · {stats.responses} avis</span>
    </span>
  )
}

/** Full rating block for the course page: average, criteria, responses, response rate, period. */
export function RatingPanel({ stats }: { stats: RatingStats }) {
  const period = `du ${formatDate(stats.period.from)} au ${formatDate(stats.period.to)}`
  return (
    <div className="rounded-[6px] bg-ivory-deep p-6 sm:p-8" data-testid="course-rating">
      <p className="eyebrow">Satisfaction des participants</p>
      {stats.publishable && stats.average != null && stats.criteria ? (
        <>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="font-mono tracking-[-0.04em] text-6xl leading-none" data-testid="rating-average">{formatScore(stats.average)}</span>
            <span className="text-ink-soft">/ 5</span>
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            {(
              [
                ['L’équipe et le formateur', stats.criteria.trainer],
                ['Le contenu pédagogique', stats.criteria.content],
                ['Les moyens et le matériel', stats.criteria.means],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="font-medium">{formatScore(value)}</dd>
                </div>
                <div className="mt-1.5 h-px bg-line">
                  <div className="h-px bg-ink" style={{ width: `${(value / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p className="mt-4 text-ink-soft">
          {stats.responses} réponse{stats.responses > 1 ? 's' : ''} à ce jour. La note est publiée à partir de {RATING_THRESHOLD} réponses.
        </p>
      )}
      <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-ink-soft">
        <span data-testid="rating-responses">{stats.responses}</span> réponse{stats.responses > 1 ? 's' : ''} sur {stats.invitations} participant{stats.invitations > 1 ? 's' : ''} interrogé{stats.invitations > 1 ? 's' : ''}
        {stats.responseRate != null && <> · taux de réponse {formatPercent(stats.responseRate)}</>}
        <br />
        Période : {period}. Calcul automatique à partir des questionnaires de fin de session.{' '}
        <Link href="/qualite#methode" className="link-underline">Méthode</Link>
      </p>
    </div>
  )
}
