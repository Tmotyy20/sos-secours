import { z } from 'zod'

import { PACK_COMPONENTS, SECTOR_CHOICES, values } from './options'

const req = (label: string, max = 200) =>
  z.string().trim().min(1, `${label} : champ obligatoire.`).max(max, `${label} : ${max} caractères maximum.`)
const opt = (max = 200) => z.string().trim().max(max).optional().transform((v) => v || undefined)

const email = z.string().trim().min(1, 'E-mail : champ obligatoire.').email('E-mail : adresse invalide.').max(200)
const phone = z
  .string()
  .trim()
  .max(30)
  .optional()
  .transform((v) => v || undefined)
  .refine((v) => !v || /^[+0-9 ().-]{6,30}$/.test(v), 'Téléphone : numéro invalide.')
const sector = z.preprocess(
  (v) => (v === '' || v == null ? undefined : v),
  z.enum(values(SECTOR_CHOICES) as [string, ...string[]], { error: 'Secteur : choix invalide.' }).optional(),
)

const contactBlock = {
  company: req('Entreprise'),
  contactName: req('Nom et prénom'),
  email,
  phone,
  sector,
}

export const quoteSchema = z
  .object({
    ...contactBlock,
    type: z.enum(['formation', 'sur-mesure']),
    course: opt(),
    participants: z.coerce.number().int('Nombre de participants : nombre entier.').min(1, 'Nombre de participants : au moins 1.').max(5000).optional(),
    packComponents: z.array(z.enum(values(PACK_COMPONENTS) as [string, ...string[]])).default([]),
    message: opt(3000),
    consent: z.literal('on', { error: 'Merci d’accepter le traitement de votre demande.' }),
  })
  .refine((d) => d.type !== 'sur-mesure' || d.packComponents.length > 0 || (d.message?.length ?? 0) >= 10, {
    message: 'Choisissez au moins un élément du Pack ou décrivez votre besoin.',
    path: ['message'],
  })

export const cartQuoteSchema = z.object({
  ...contactBlock,
  message: opt(3000),
  items: z
    .array(z.object({ product: z.coerce.number().int().positive(), quantity: z.coerce.number().int().min(1).max(100000) }))
    .min(1, 'Votre panier de devis est vide.'),
  consent: z.literal('on', { error: 'Merci d’accepter le traitement de votre demande.' }),
})

export const contactSchema = z.object({
  name: req('Nom et prénom'),
  company: opt(),
  email,
  phone,
  subject: req('Objet'),
  message: req('Message', 3000).refine((v) => v.length >= 10, 'Message : 10 caractères minimum.'),
  consent: z.literal('on', { error: 'Merci d’accepter le traitement de votre demande.' }),
})

export const registrationSchema = z.object({
  ...contactBlock,
  session: z.coerce.number().int().positive('Session : choisissez une date.'),
  participants: z
    .array(z.object({ name: req('Participant', 120), email }))
    .min(1, 'Ajoutez au moins un participant.')
    .max(20, '20 participants maximum par inscription.'),
  adaptationNeeds: opt(2000),
  cgv: z.literal('on', { error: 'Merci d’accepter les conditions générales de vente.' }),
})

const score = z.coerce.number({ error: 'Choisissez une note.' }).int().min(1, 'Choisissez une note.').max(5)
export const evaluationSchema = z.object({
  token: z.string().trim().min(8).max(100),
  trainer: score,
  content: score,
  means: score,
  comment: opt(2000),
})

export type FormState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  errors?: Record<string, string>
  values?: Record<string, string>
}

/** Flattens Zod issues into { field: first message }. Array paths become "participants.0.email". */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.') || '_form'
    out[key] ??= issue.message
  }
  return out
}

/** Separator for repeated fields (checkbox groups, participant rows) in echoed values. */
export const MULTI = '\u241f'

/** Keeps what the visitor typed (strings only) so the form can be re-rendered after an error. */
export function echo(form: FormData) {
  const out: Record<string, string> = {}
  for (const [k, v] of form.entries()) {
    if (typeof v !== 'string' || k === 'website') continue
    out[k] = k in out ? `${out[k]}${MULTI}${v}` : v
  }
  return out
}
