import Link from 'next/link'

import { formatDate, formatTime } from '@/lib/format'
import type { SessionWithSeats } from '@/lib/queries'

import { buttonClass } from '../ui/Button'

export function SessionList({ sessions, courseSlug }: { sessions: SessionWithSeats[]; courseSlug: string }) {
  if (!sessions.length) {
    return (
      <p className="rounded-[6px] bg-ivory-deep p-6 text-sm text-ink-soft">
        Aucune session inter-entreprises programmée pour le moment. Cette formation est proposée en intra-entreprise, aux dates de votre choix.
      </p>
    )
  }
  return (
    <ul data-fx-stagger className="divide-y divide-line border-y border-line" data-testid="session-list">
      {sessions.map((s) => {
        const full = s.seatsLeft === 0 || s.status === 'closed'
        const few = !full && s.seatsLeft <= 3
        return (
          <li key={s.id} className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="font-mono tracking-[-0.04em] text-2xl leading-tight">{formatDate(s.startDate)}</p>
              <p className="mt-1 text-sm text-ink-soft">
                {formatTime(s.startDate)} – {formatTime(s.endDate)}
                {new Date(s.endDate).toDateString() !== new Date(s.startDate).toDateString() && <> · jusqu’au {formatDate(s.endDate, { year: undefined })}</>}
                {' · '}
                {s.location}
              </p>
              <p className={`mt-2 text-sm ${full ? 'text-ink-mute' : few ? 'text-accent' : 'text-success'}`}>
                {full ? 'Complet' : `${s.seatsLeft} place${s.seatsLeft > 1 ? 's' : ''} restante${s.seatsLeft > 1 ? 's' : ''}`}
                <span className="text-ink-mute"> sur {s.capacity}</span>
              </p>
            </div>
            {full ? (
              <Link href={`/devis?formation=${courseSlug}`} className={buttonClass('secondary', 'px-5! py-3!')}>Être recontacté</Link>
            ) : (
              <Link href={`/formations/${courseSlug}/inscription?session=${s.id}`} className={buttonClass('primary', 'px-5! py-3!')}>S’inscrire</Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
