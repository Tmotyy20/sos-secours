'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { submitQuote } from '@/app/(frontend)/actions'
import { PACK_COMPONENTS } from '@/lib/options'
import { MULTI, type FormState } from '@/lib/validation'

import { Checkbox, ErrorSummary, Field, Honeypot, LEGAL_NOTE, SectorSelect, Submit, Success } from './Fields'

type Props = {
  type: 'formation' | 'sur-mesure'
  courses?: { slug: string; title: string }[]
  defaultCourse?: string
  defaultPack?: string[]
}

export function QuoteForm({ type, courses = [], defaultCourse, defaultPack = [] }: Props) {
  const [state, action] = useActionState<FormState, FormData>(submitQuote, { status: 'idle' })
  if (state.status === 'success') {
    return (
      <Success state={state}>
        <p className="mt-6 text-sm"><Link href="/formations" className="link-underline">Parcourir les formations</Link></p>
      </Success>
    )
  }
  const packChecked = (v: string) => (state.values ? (state.values.packComponents ?? '').split(MULTI).includes(v) : defaultPack.includes(v))
  return (
    <form action={action} noValidate className="relative space-y-6" aria-label={type === 'sur-mesure' ? 'Décrire votre besoin sur mesure' : 'Demande de devis'}>
      <input type="hidden" name="type" value={type} />
      <Honeypot />
      <ErrorSummary state={state} />

      {type === 'formation' && (
        <div className="grid gap-6 sm:grid-cols-[1fr_200px]">
          <div>
            <label htmlFor="f-course" className="field-label">Formation <span className="font-normal text-ink-mute">(facultatif)</span></label>
            <select id="f-course" name="course" className="field" defaultValue={state.values?.course ?? defaultCourse ?? ''}>
              <option value="">Je ne sais pas encore / plusieurs formations</option>
              {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </div>
          <Field name="participants" label="Participants" type="number" inputMode="numeric" min={1} state={state} />
        </div>
      )}

      {type === 'sur-mesure' && (
        <fieldset>
          <legend className="field-label">Éléments du Pack sur mesure</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {PACK_COMPONENTS.map((p) => (
              <label key={p.value} className="flex cursor-pointer items-center gap-3 rounded-[6px] bg-ivory-deep px-4 py-3 text-sm ring-ink transition-colors has-checked:ring-1">
                <input type="checkbox" name="packComponents" value={p.value} defaultChecked={packChecked(p.value)} className="size-4 accent-ink" />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="company" label="Entreprise" required autoComplete="organization" state={state} />
        <SectorSelect state={state} />
        <Field name="contactName" label="Nom et prénom" required autoComplete="name" state={state} />
        <Field name="email" label="E-mail professionnel" type="email" required autoComplete="email" inputMode="email" state={state} />
        <Field name="phone" label="Téléphone" type="tel" autoComplete="tel" inputMode="tel" state={state} />
      </div>
      <Field
        name="message"
        label={type === 'sur-mesure' ? 'Votre besoin' : 'Précisions'}
        textarea
        state={state}
        placeholder={type === 'sur-mesure' ? 'Contexte, publics, nombre de personnes, sites, échéances…' : 'Dates souhaitées, lieu, contraintes…'}
      />
      <Checkbox name="consent" required state={state}>J’accepte que SOS SECOURS utilise ces informations pour répondre à ma demande.</Checkbox>
      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs text-ink-mute">{LEGAL_NOTE}</p>
        <Submit>Envoyer la demande</Submit>
      </div>
    </form>
  )
}
