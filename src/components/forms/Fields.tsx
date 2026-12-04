'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useFormStatus } from 'react-dom'

import type { FormState } from '@/lib/validation'

import { Button } from '../ui/Button'
import { CheckIcon } from '../ui/Icons'

type FieldProps = {
  name: string
  label: string
  state: FormState
  type?: string
  required?: boolean
  autoComplete?: string
  placeholder?: string
  textarea?: boolean
  rows?: number
  defaultValue?: string
  hint?: string
  inputMode?: 'numeric' | 'tel' | 'email' | 'text'
  min?: number
}

export function Field({ name, label, state, type = 'text', required, textarea, rows = 5, defaultValue, hint, ...rest }: FieldProps) {
  const error = state.errors?.[name]
  const id = `f-${name}`
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    defaultValue: state.values?.[name] ?? defaultValue,
    className: 'field',
  }
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-accent" aria-hidden>*</span> : <span className="font-normal text-ink-mute">(facultatif)</span>}
      </label>
      {textarea ? <textarea rows={rows} {...common} placeholder={rest.placeholder} /> : <input type={type} {...common} {...rest} />}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-mute">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

export function SectorSelect({ state, defaultValue }: { state: FormState; defaultValue?: string }) {
  return (
    <div>
      <label htmlFor="f-sector" className="field-label">Secteur <span className="font-normal text-ink-mute">(facultatif)</span></label>
      <select id="f-sector" name="sector" className="field" defaultValue={state.values?.sector ?? defaultValue ?? ''}>
        <option value="">—</option>
        <option value="luxe">Luxe</option>
        <option value="btp">BTP</option>
        <option value="autre">Autre secteur</option>
      </select>
    </div>
  )
}

export function Checkbox({ name, state, children, required, value = 'on', defaultChecked }: { name: string; state: FormState; children: ReactNode; required?: boolean; value?: string; defaultChecked?: boolean }) {
  const error = state.errors?.[name]
  const checked = state.values ? state.values[name] === value : defaultChecked
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name={name} value={value} required={required} defaultChecked={checked} aria-invalid={error ? true : undefined} className="mt-1 size-4 shrink-0 accent-ink" />
        <span>{children}</span>
      </label>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[10000px] h-0 w-0 overflow-hidden">
      <label>Ne pas remplir <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  )
}

export function Submit({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} arrow={!pending} className="w-full sm:w-auto sm:whitespace-nowrap">
      {pending ? 'Envoi en cours…' : children}
    </Button>
  )
}

export function ErrorSummary({ state }: { state: FormState }) {
  if (state.status !== 'error' || !state.message) return null
  return (
    <div role="alert" className="border-l-2 border-accent bg-paper px-5 py-4 text-sm">
      <p className="font-medium text-accent">{state.message}</p>
      {state.errors && Object.keys(state.errors).length > 0 && (
        <ul className="mt-2 list-inside list-disc text-ink-soft">
          {Object.entries(state.errors).map(([k, v]) => <li key={k}>{v}</li>)}
        </ul>
      )}
    </div>
  )
}

export function Success({ state, children }: { state: FormState; children?: ReactNode }) {
  return (
    <div role="status" className="rounded-[6px] bg-ivory-deep p-8 sm:p-10" data-testid="form-success">
      <span className="flex size-10 items-center justify-center rounded-full bg-ink text-ivory"><CheckIcon className="size-5" /></span>
      <p className="mt-6 tracking-[-0.03em] text-3xl">Demande bien reçue</p>
      <p className="mt-3 max-w-xl text-ink-soft">{state.message}</p>
      {children}
    </div>
  )
}

export const LEGAL_NOTE = (
  <>
    Vos données servent uniquement à traiter votre demande. Elles sont conservées 3 ans à compter du dernier contact.{' '}
    <Link href="/informations/confidentialite" className="link-underline">Confidentialité</Link>
  </>
)
