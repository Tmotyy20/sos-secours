'use client'

import { useActionState } from 'react'

import { submitContact } from '@/app/(frontend)/actions'
import type { FormState } from '@/lib/validation'

import { Checkbox, ErrorSummary, Field, Honeypot, LEGAL_NOTE, Submit, Success } from './Fields'

export function ContactForm() {
  const [state, action] = useActionState<FormState, FormData>(submitContact, { status: 'idle' })
  if (state.status === 'success') return <Success state={state} />
  return (
    <form action={action} noValidate className="relative space-y-6" aria-label="Formulaire de contact">
      <Honeypot />
      <ErrorSummary state={state} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Nom et prénom" required autoComplete="name" state={state} />
        <Field name="company" label="Entreprise" autoComplete="organization" state={state} />
        <Field name="email" label="E-mail" type="email" required autoComplete="email" state={state} />
        <Field name="phone" label="Téléphone" type="tel" autoComplete="tel" state={state} />
      </div>
      <Field name="subject" label="Objet" required state={state} />
      <Field name="message" label="Message" textarea required state={state} />
      <Checkbox name="consent" required state={state}>J’accepte que SOS SECOURS utilise ces informations pour répondre à mon message.</Checkbox>
      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs text-ink-mute">{LEGAL_NOTE}</p>
        <Submit>Envoyer</Submit>
      </div>
    </form>
  )
}
