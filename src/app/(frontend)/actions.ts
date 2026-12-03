'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

import { absoluteUrl, sendMail } from '@/lib/email'
import { formatDate, formatTime } from '@/lib/format'
import { labelOf, PACK_COMPONENTS } from '@/lib/options'
import { getPayloadClient } from '@/lib/payload'
import { getSession } from '@/lib/queries'
import { NOTIFY_EMAIL, SITE } from '@/lib/site'
import {
  cartQuoteSchema,
  contactSchema,
  echo,
  evaluationSchema,
  fieldErrors,
  quoteSchema,
  registrationSchema,
  type FormState,
} from '@/lib/validation'

const INVALID = 'Certains champs sont à corriger.'
/** Bots fill the hidden "website" field; we pretend success and store nothing. */
const isBot = (form: FormData) => Boolean(form.get('website'))
const origin = async () => (await headers()).get('origin')

/* ------------------------------------------------------------------ Quote (formation / sur mesure) */
export async function submitQuote(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { status: 'success' }
  const parsed = quoteSchema.safeParse({
    ...Object.fromEntries(form),
    packComponents: form.getAll('packComponents'),
    participants: form.get('participants') || undefined,
  })
  if (!parsed.success) return { status: 'error', message: INVALID, errors: fieldErrors(parsed.error), values: echo(form) }
  const d = parsed.data

  const payload = await getPayloadClient()
  let courseTitle: string | undefined
  let courseId: number | undefined
  if (d.course) {
    const { docs } = await payload.find({ collection: 'courses', where: { slug: { equals: d.course } }, limit: 1, depth: 0 })
    courseId = docs[0]?.id
    courseTitle = docs[0]?.title
  }
  await payload.create({
    collection: 'quote-requests',
    data: {
      type: d.type,
      status: 'new',
      company: d.company,
      sector: d.sector as 'luxe' | 'btp' | 'autre' | undefined,
      contactName: d.contactName,
      email: d.email,
      phone: d.phone,
      course: courseId,
      participants: d.participants,
      packComponents: d.packComponents as never,
      message: d.message,
    },
  })

  const subject = d.type === 'sur-mesure' ? 'Votre demande de formation sur mesure' : 'Votre demande de devis'
  const details = [
    courseTitle && `Formation : ${courseTitle}`,
    d.participants && `Participants : ${d.participants}`,
    d.packComponents.length && `Pack sur mesure : ${d.packComponents.map((p) => labelOf(PACK_COMPONENTS, p)).join(', ')}`,
    d.message && `Votre message : ${d.message}`,
  ].filter(Boolean) as string[]
  await sendMail(payload, d.email, `${subject} · SOS SECOURS`, 'Nous avons bien reçu votre demande', [
    `Bonjour ${d.contactName},`,
    `Merci pour votre demande. Un conseiller SOS SECOURS vous répond sous 24 h ouvrées.`,
    ...details,
    `Pour toute précision : ${SITE.phone} · ${SITE.email}`,
  ])
  await sendMail(payload, NOTIFY_EMAIL, `[Devis] ${d.company}${courseTitle ? ` · ${courseTitle}` : ''}`, 'Nouvelle demande de devis', [
    `${d.contactName} (${d.company}), ${d.email}${d.phone ? `, ${d.phone}` : ''}`,
    ...details,
  ], { href: absoluteUrl('/dashboard', await origin()), label: 'Ouvrir le tableau de bord' })

  return { status: 'success', message: `Merci ${d.contactName}. Votre demande est enregistrée : nous vous répondons sous 24 h ouvrées. Un e-mail de confirmation vient de vous être envoyé.` }
}

/* ------------------------------------------------------------------ Shop quote cart */
export async function submitCartQuote(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { status: 'success' }
  let items: unknown = []
  try {
    items = JSON.parse(String(form.get('items') || '[]'))
  } catch {
    /* handled by validation */
  }
  const parsed = cartQuoteSchema.safeParse({ ...Object.fromEntries(form), items })
  if (!parsed.success) return { status: 'error', message: INVALID, errors: fieldErrors(parsed.error), values: echo(form) }
  const d = parsed.data

  const payload = await getPayloadClient()
  const { docs: products } = await payload.find({
    collection: 'products',
    where: { id: { in: d.items.map((i) => i.product) } },
    pagination: false,
    depth: 0,
  })
  const lines = d.items.flatMap((i) => {
    const p = products.find((x) => x.id === i.product)
    return p ? [{ product: p, quantity: Math.max(i.quantity, p.minQuantity ?? 1) }] : []
  })
  if (!lines.length) return { status: 'error', message: 'Les produits de votre panier ne sont plus disponibles.', values: echo(form) }

  await payload.create({
    collection: 'quote-requests',
    data: {
      type: 'boutique',
      status: 'new',
      company: d.company,
      sector: d.sector as 'luxe' | 'btp' | 'autre' | undefined,
      contactName: d.contactName,
      email: d.email,
      phone: d.phone,
      items: lines.map((l) => ({ product: l.product.id, quantity: l.quantity })),
      message: d.message,
    },
  })
  const summary = lines.map((l) => `${l.quantity} × ${l.product.name}${l.product.reference ? ` (réf. ${l.product.reference})` : ''}`)
  await sendMail(payload, d.email, 'Votre demande de devis matériel · SOS SECOURS', 'Nous avons bien reçu votre demande de devis', [
    `Bonjour ${d.contactName},`,
    'Voici le matériel demandé. Nous vous adressons un devis détaillé sous 24 h ouvrées. Aucun paiement n’est demandé en ligne.',
    ...summary,
  ])
  await sendMail(payload, NOTIFY_EMAIL, `[Boutique] ${d.company} · ${lines.length} produit(s)`, 'Nouvelle demande de devis matériel', [
    `${d.contactName} (${d.company}), ${d.email}`,
    ...summary,
    ...(d.message ? [`Message : ${d.message}`] : []),
  ])
  return { status: 'success', message: `Merci ${d.contactName}. Votre demande de devis est enregistrée : vous recevrez un devis détaillé sous 24 h ouvrées.` }
}

/* ------------------------------------------------------------------ Contact */
export async function submitContact(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { status: 'success' }
  const parsed = contactSchema.safeParse(Object.fromEntries(form))
  if (!parsed.success) return { status: 'error', message: INVALID, errors: fieldErrors(parsed.error), values: echo(form) }
  const d = parsed.data
  const payload = await getPayloadClient()
  await payload.create({
    collection: 'contact-messages',
    data: { name: d.name, company: d.company, email: d.email, phone: d.phone, subject: d.subject, message: d.message },
  })
  await sendMail(payload, d.email, 'Votre message · SOS SECOURS', 'Nous avons bien reçu votre message', [
    `Bonjour ${d.name},`,
    'Merci pour votre message. Nous vous répondons sous 24 h ouvrées.',
    `Objet : ${d.subject}`,
  ])
  await sendMail(payload, NOTIFY_EMAIL, `[Contact] ${d.subject}`, 'Nouveau message de contact', [
    `${d.name}${d.company ? ` (${d.company})` : ''}, ${d.email}${d.phone ? `, ${d.phone}` : ''}`,
    d.message,
  ])
  return { status: 'success', message: `Merci ${d.name}. Votre message est bien parvenu à notre équipe : réponse sous 24 h ouvrées.` }
}

/* ------------------------------------------------------------------ Registration */
export async function submitRegistration(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { status: 'success' }
  const names = form.getAll('participantName').map(String)
  const emails = form.getAll('participantEmail').map(String)
  const participants = names
    .map((name, i) => ({ name, email: emails[i] ?? '' }))
    .filter((p, i) => i === 0 || p.name.trim() || p.email.trim())
  const parsed = registrationSchema.safeParse({ ...Object.fromEntries(form), participants })
  if (!parsed.success) return { status: 'error', message: INVALID, errors: fieldErrors(parsed.error), values: echo(form) }
  const d = parsed.data

  // Server-side checks: the session must exist, be open, and have enough seats.
  const session = await getSession(d.session)
  if (!session || session.status !== 'open' || new Date(session.startDate) < new Date()) {
    return { status: 'error', message: 'Cette session n’est plus ouverte aux inscriptions.', values: echo(form) }
  }
  if (d.participants.length > session.seatsLeft) {
    return {
      status: 'error',
      message: `Il reste ${session.seatsLeft} place${session.seatsLeft > 1 ? 's' : ''} sur cette session.`,
      errors: { participants: `Réduisez le nombre de participants à ${session.seatsLeft} ou choisissez une autre date.` },
      values: echo(form),
    }
  }
  const course = typeof session.course === 'object' ? session.course : null
  if (!course) return { status: 'error', message: 'Formation introuvable.', values: echo(form) }

  const payload = await getPayloadClient()
  await payload.create({
    collection: 'registrations',
    data: {
      session: session.id,
      course: course.id,
      status: 'new',
      company: d.company,
      sector: d.sector as 'luxe' | 'btp' | 'autre' | undefined,
      contactName: d.contactName,
      contactEmail: d.email,
      contactPhone: d.phone,
      participants: d.participants,
      adaptationNeeds: d.adaptationNeeds,
      cgvAcceptedAt: new Date().toISOString(),
    },
  })
  revalidatePath(`/formations/${course.slug}`)

  const when = `${formatDate(session.startDate)}, ${formatTime(session.startDate)} – ${formatTime(session.endDate)}`
  await sendMail(payload, d.email, `Inscription enregistrée : ${course.title}`, 'Votre inscription est enregistrée', [
    `Bonjour ${d.contactName},`,
    `Nous avons bien reçu l’inscription de ${d.participants.length} participant${d.participants.length > 1 ? 's' : ''} à la formation « ${course.title} ».`,
    `Session : ${when}, ${session.location}.`,
    `Participants : ${d.participants.map((p) => p.name).join(', ')}.`,
    'Nous vous adressons la convention de formation au plus tard une semaine avant le début de la session. Chaque participant recevra sa convocation.',
    ...(d.adaptationNeeds ? ['Votre demande d’adaptation a été transmise à notre référent handicap, qui vous contactera.'] : []),
  ], { href: absoluteUrl(`/formations/${course.slug}`, await origin()), label: 'Revoir la fiche formation' })
  await sendMail(payload, NOTIFY_EMAIL, `[Inscription] ${course.shortTitle || course.title} · ${formatDate(session.startDate)} · ${d.company}`, 'Nouvelle inscription', [
    `${d.company} · ${d.contactName}, ${d.email}`,
    `${d.participants.length} participant(s) : ${d.participants.map((p) => `${p.name} <${p.email}>`).join(', ')}`,
    ...(d.adaptationNeeds ? [`Besoins d’adaptation : ${d.adaptationNeeds}`] : []),
  ], { href: absoluteUrl('/dashboard', await origin()), label: 'Ouvrir le tableau de bord' })

  return {
    status: 'success',
    message: `Inscription enregistrée pour ${d.participants.length} participant${d.participants.length > 1 ? 's' : ''} le ${formatDate(session.startDate)}. Un e-mail de confirmation a été envoyé à ${d.email}.`,
  }
}

/* ------------------------------------------------------------------ Evaluation (single-use link) */
export async function submitEvaluation(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = evaluationSchema.safeParse(Object.fromEntries(form))
  if (!parsed.success) return { status: 'error', message: 'Merci de noter chacun des trois critères.', errors: fieldErrors(parsed.error), values: echo(form) }
  const d = parsed.data
  const payload = await getPayloadClient()

  // Atomic single use: only a row still "pending" with this token is updated.
  const { docs } = await payload.update({
    collection: 'evaluations',
    where: { and: [{ token: { equals: d.token } }, { status: { equals: 'pending' } }] },
    data: { status: 'completed', trainer: d.trainer, content: d.content, means: d.means, comment: d.comment, completedAt: new Date().toISOString() },
    depth: 1,
  })
  if (!docs.length) return { status: 'error', message: 'Ce lien d’évaluation a déjà été utilisé ou n’est plus valide.' }

  const course = docs[0].course
  if (typeof course === 'object') revalidatePath(`/formations/${course.slug}`)
  return { status: 'success', message: 'Merci. Votre évaluation est enregistrée : elle est déjà prise en compte dans la note de la formation.' }
}
