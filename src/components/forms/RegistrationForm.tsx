'use client'

import Link from 'next/link'
import { useActionState, useState } from 'react'

import { submitRegistration } from '@/app/(frontend)/actions'
import { MULTI, type FormState } from '@/lib/validation'

import { buttonClass } from '../ui/Button'
import { CloseIcon } from '../ui/Icons'
import { Checkbox, ErrorSummary, Field, Honeypot, SectorSelect, Submit, Success } from './Fields'

type SessionOption = { id: number; label: string; detail: string; seatsLeft: number }

export function RegistrationForm({ sessions, defaultSession, courseSlug }: { sessions: SessionOption[]; defaultSession?: number; courseSlug: string }) {
  const [state, action] = useActionState<FormState, FormData>(submitRegistration, { status: 'idle' })
  const initialRows = () => {
    const names = state.values?.participantName?.split(MULTI) ?? ['']
    const emails = state.values?.participantEmail?.split(MULTI) ?? ['']
    return names.map((n, i) => ({ key: i, name: n, email: emails[i] ?? '' }))
  }
  const [rows, setRows] = useState(initialRows)
  const [nextKey, setNextKey] = useState(100)
  const [session, setSession] = useState<number | undefined>(Number(state.values?.session) || defaultSession || sessions.find((s) => s.seatsLeft > 0)?.id)
  const seats = sessions.find((s) => s.id === session)?.seatsLeft ?? 0
  // React resets the form after each submission: refill rows from what was sent.
  const sentNames = state.values?.participantName?.split(MULTI)
  const sentEmails = state.values?.participantEmail?.split(MULTI)

  if (state.status === 'success') {
    return (
      <Success state={state}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/formations/${courseSlug}`} className={buttonClass('secondary')}>Retour à la formation</Link>
          <Link href="/formations" className={buttonClass('ghost')}>Autres formations</Link>
        </div>
      </Success>
    )
  }

  return (
    <form action={action} noValidate className="relative space-y-10" aria-label="Inscription à une session">
      <Honeypot />
      <ErrorSummary state={state} />

      <fieldset>
        <legend className="tracking-[-0.03em] text-2xl">1. Session</legend>
        <div className="mt-4 grid gap-3">
          {sessions.map((s) => {
            const full = s.seatsLeft === 0
            return (
              <label key={s.id} className={`flex cursor-pointer items-center justify-between gap-4 rounded-[6px] border px-5 py-4 transition-colors ${session === s.id ? 'border-ink bg-ivory-deep' : 'border-line'} ${full ? 'cursor-not-allowed opacity-50' : 'hover:border-ink'}`}>
                <span className="flex items-center gap-4">
                  <input type="radio" name="session" value={s.id} checked={session === s.id} disabled={full} onChange={() => setSession(s.id)} className="size-4 accent-ink" />
                  <span>
                    <span className="block tracking-[-0.03em] text-xl">{s.label}</span>
                    <span className="block text-sm text-ink-soft">{s.detail}</span>
                  </span>
                </span>
                <span className={`shrink-0 text-sm ${full ? 'text-ink-mute' : s.seatsLeft <= 3 ? 'text-accent' : 'text-success'}`}>
                  {full ? 'Complet' : `${s.seatsLeft} place${s.seatsLeft > 1 ? 's' : ''}`}
                </span>
              </label>
            )
          })}
        </div>
        {state.errors?.session && <p className="field-error">{state.errors.session}</p>}
      </fieldset>

      <fieldset>
        <legend className="tracking-[-0.03em] text-2xl">2. Participants</legend>
        <p className="mt-1 text-sm text-ink-soft">Chaque participant recevra sa convocation et, en fin de session, son lien d’évaluation.</p>
        <ol className="mt-4 space-y-3">
          {rows.map((r, i) => (
            <li key={r.key} className="grid items-end gap-3 border-l-2 border-line pl-4 sm:grid-cols-[1fr_1fr_auto]">
              <div>
                <label htmlFor={`pn-${r.key}`} className="field-label">Participant {i + 1} · nom et prénom</label>
                <input id={`pn-${r.key}`} name="participantName" defaultValue={sentNames?.[i] ?? r.name} required autoComplete="off" className="field" aria-invalid={state.errors?.[`participants.${i}.name`] ? true : undefined} />
                {state.errors?.[`participants.${i}.name`] && <p className="field-error">{state.errors[`participants.${i}.name`]}</p>}
              </div>
              <div>
                <label htmlFor={`pe-${r.key}`} className="field-label">E-mail</label>
                <input id={`pe-${r.key}`} name="participantEmail" type="email" defaultValue={sentEmails?.[i] ?? r.email} required autoComplete="off" className="field" aria-invalid={state.errors?.[`participants.${i}.email`] ? true : undefined} />
                {state.errors?.[`participants.${i}.email`] && <p className="field-error">{state.errors[`participants.${i}.email`]}</p>}
              </div>
              {rows.length > 1 ? (
                <button type="button" onClick={() => setRows((rs) => rs.filter((x) => x.key !== r.key))} className="mb-1 p-2 text-ink-mute hover:text-accent" aria-label={`Retirer le participant ${i + 1}`}>
                  <CloseIcon className="size-5" />
                </button>
              ) : <span />}
            </li>
          ))}
        </ol>
        {state.errors?.participants && <p className="field-error">{state.errors.participants}</p>}
        <button
          type="button"
          disabled={rows.length >= Math.min(20, seats || 20)}
          onClick={() => {
            setRows((rs) => [...rs, { key: nextKey, name: '', email: '' }])
            setNextKey((k) => k + 1)
          }}
          className="mt-4 rounded-full bg-ink/[0.07] px-4 py-2 text-sm font-medium hover:text-accent disabled:opacity-40"
        >
          + Ajouter un participant
        </button>
        {seats > 0 && <p className="mt-1 text-xs text-ink-mute">{seats} place{seats > 1 ? 's' : ''} disponible{seats > 1 ? 's' : ''} sur cette session.</p>}
      </fieldset>

      <fieldset>
        <legend className="tracking-[-0.03em] text-2xl">3. Entreprise et contact</legend>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <Field name="company" label="Entreprise" required autoComplete="organization" state={state} />
          <SectorSelect state={state} />
          <Field name="contactName" label="Nom et prénom du contact" required autoComplete="name" state={state} />
          <Field name="email" label="E-mail" type="email" required autoComplete="email" state={state} />
          <Field name="phone" label="Téléphone" type="tel" autoComplete="tel" state={state} />
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="tracking-[-0.03em] text-2xl">4. Besoins et conditions</legend>
        <Field
          name="adaptationNeeds"
          label="Besoins d’adaptation (situation de handicap, rythme, supports…)"
          textarea
          rows={3}
          state={state}
          hint="Transmis uniquement au référent handicap, pour préparer les adaptations."
        />
        <Checkbox name="cgv" required state={state}>
          J’accepte les <Link href="/informations/cgv" className="link-underline" target="_blank">conditions générales de vente</Link> (convention adressée avant la session, conditions d’annulation).
        </Checkbox>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs text-ink-mute">Aucun paiement en ligne : la facture est émise après la formation.</p>
        <Submit>Confirmer l’inscription</Submit>
      </div>
    </form>
  )
}
