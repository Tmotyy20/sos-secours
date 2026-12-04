'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { submitEvaluation } from '@/app/(frontend)/actions'
import type { FormState } from '@/lib/validation'

import { buttonClass } from '../ui/Button'
import { CheckIcon } from '../ui/Icons'
import { ErrorSummary, Field, Submit } from './Fields'

const CRITERIA = [
  { name: 'trainer', label: 'L’équipe et le formateur' },
  { name: 'content', label: 'Le contenu pédagogique' },
  { name: 'means', label: 'Les moyens et le matériel' },
] as const

const LABELS = ['Très insuffisant', 'Insuffisant', 'Correct', 'Bien', 'Excellent']

export function EvaluationForm({ token, courseSlug }: { token: string; courseSlug: string }) {
  const [state, action] = useActionState<FormState, FormData>(submitEvaluation, { status: 'idle' })
  if (state.status === 'success') {
    return (
      <div role="status" className="rounded-[6px] bg-ivory-deep p-8 sm:p-10" data-testid="evaluation-success">
        <span className="flex size-10 items-center justify-center rounded-full bg-ink text-ivory"><CheckIcon className="size-5" /></span>
        <p className="mt-6 tracking-[-0.03em] text-3xl">Merci pour votre retour</p>
        <p className="mt-3 text-ink-soft">{state.message}</p>
        <Link href={`/formations/${courseSlug}`} className={buttonClass('secondary', 'mt-8')}>Voir la fiche de la formation</Link>
      </div>
    )
  }
  return (
    <form action={action} className="space-y-10" aria-label="Évaluation de la formation">
      <input type="hidden" name="token" value={token} />
      <ErrorSummary state={state} />
      {CRITERIA.map((c) => (
        <fieldset key={c.name}>
          <legend className="tracking-[-0.03em] text-2xl">{c.label}</legend>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="group cursor-pointer">
                <input type="radio" name={c.name} value={n} required defaultChecked={state.values?.[c.name] === String(n)} className="peer sr-only" />
                <span className="flex h-16 flex-col items-center justify-center rounded-[6px] bg-ivory-deep transition-colors group-hover:bg-ink/10 peer-checked:bg-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                  <span className="font-mono tracking-[-0.04em] text-2xl leading-none">{n}</span>
                  <span className="mt-1 hidden text-[10px] tracking-wide sm:block">{LABELS[n - 1]}</span>
                </span>
              </label>
            ))}
          </div>
          {state.errors?.[c.name] && <p className="field-error">{state.errors[c.name]}</p>}
        </fieldset>
      ))}
      <Field name="comment" label="Un commentaire" textarea rows={4} state={state} />
      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs text-ink-mute">Lien personnel, utilisable une seule fois. Seules des moyennes sont publiées, jamais votre nom.</p>
        <Submit>Envoyer mon évaluation</Submit>
      </div>
    </form>
  )
}
