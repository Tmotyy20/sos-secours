'use client'

import Link from 'next/link'
import { useActionState, useEffect } from 'react'

import { submitCartQuote } from '@/app/(frontend)/actions'
import type { FormState } from '@/lib/validation'

import { useCart } from '../cart/CartProvider'
import { Checkbox, ErrorSummary, Field, Honeypot, LEGAL_NOTE, SectorSelect, Submit, Success } from '../forms/Fields'
import { buttonClass } from '../ui/Button'
import { CloseIcon } from '../ui/Icons'

export function CartQuote() {
  const { lines, ready, setQuantity, remove, clear } = useCart()
  const [state, action] = useActionState<FormState, FormData>(submitCartQuote, { status: 'idle' })

  useEffect(() => {
    if (state.status === 'success') clear()
  }, [state.status, clear])

  if (state.status === 'success') {
    return (
      <Success state={state}>
        <Link href="/boutique" className={buttonClass('secondary', 'mt-8')}>Retour à la boutique</Link>
      </Success>
    )
  }
  if (!ready) return <p className="text-ink-soft">Chargement du panier…</p>
  if (!lines.length) {
    return (
      <div className="rounded-[6px] bg-ivory-deep p-10 text-center">
        <p className="tracking-[-0.03em] text-3xl">Votre panier de devis est vide</p>
        <p className="mt-3 text-ink-soft">Ajoutez du matériel depuis la boutique pour recevoir un devis.</p>
        <Link href="/boutique" className={buttonClass('primary', 'mt-8')}>Voir la boutique</Link>
      </div>
    )
  }

  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <section aria-labelledby="cart-title" className="lg:col-span-5">
        <h2 id="cart-title" className="text-3xl">Matériel demandé</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line" data-testid="cart-lines">
          {lines.map((l) => (
            <li key={l.productId} className="flex items-center gap-4 py-5">
              <div className="min-w-0 flex-1">
                <Link href={`/boutique/${l.slug}`} className="tracking-[-0.03em] text-xl hover:text-accent">{l.name}</Link>
                {l.minQuantity > 1 && <p className="text-xs text-ink-mute">Minimum {l.minQuantity}</p>}
              </div>
              <label className="sr-only" htmlFor={`q-${l.productId}`}>Quantité pour {l.name}</label>
              <input
                id={`q-${l.productId}`}
                type="number"
                min={l.minQuantity}
                value={l.quantity}
                onChange={(e) => setQuantity(l.productId, Number(e.target.value) || l.minQuantity)}
                className="field w-24! py-2!"
              />
              <button type="button" onClick={() => remove(l.productId)} className="p-2 text-ink-mute hover:text-accent" aria-label={`Retirer ${l.name}`}>
                <CloseIcon className="size-5" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-mute">Aucun paiement en ligne. Prix, disponibilités et délais vous sont confirmés dans le devis.</p>
      </section>

      <section aria-labelledby="contact-title" className="lg:col-span-7">
        <h2 id="contact-title" className="text-3xl">Vos coordonnées</h2>
        <form action={action} noValidate className="relative mt-6 space-y-6">
          <Honeypot />
          <input type="hidden" name="items" value={JSON.stringify(lines.map((l) => ({ product: l.productId, quantity: l.quantity })))} />
          <ErrorSummary state={state} />
          <div className="grid gap-6 sm:grid-cols-2">
            <Field name="company" label="Entreprise" required autoComplete="organization" state={state} />
            <SectorSelect state={state} />
            <Field name="contactName" label="Nom et prénom" required autoComplete="name" state={state} />
            <Field name="email" label="E-mail professionnel" type="email" required autoComplete="email" state={state} />
            <Field name="phone" label="Téléphone" type="tel" autoComplete="tel" state={state} />
          </div>
          <Field name="message" label="Précisions" textarea rows={4} state={state} placeholder="Adresse de livraison, échéance, installation…" />
          <Checkbox name="consent" required state={state}>J’accepte que SOS SECOURS utilise ces informations pour établir mon devis.</Checkbox>
          <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-xs text-ink-mute">{LEGAL_NOTE}</p>
            <Submit>Envoyer la demande de devis</Submit>
          </div>
        </form>
      </section>
    </div>
  )
}
