/**
 * Recreates ALL the POC demo data (CLAUDE.md §7). Run with `pnpm seed` (or `make seed`).
 * Destructive on purpose: catalogue, sessions, requests, evaluations, products and references
 * are wiped and rebuilt. Users are kept; the admin account comes from SEED_ADMIN_*.
 * Every person and company created here is fictional; e-mail addresses use the reserved .test domain.
 */
import configPromise from '@payload-config'
import { getPayload, type CollectionSlug } from 'payload'

import { COURSES, QUALIOPI_COMMON } from './courses'
import { DEMO_EVALUATION_TOKEN } from '../lib/demo'
import { PRODUCTS, REFERENCES, SECTORS } from './content'

const email = process.env.SEED_ADMIN_EMAIL
const password = process.env.SEED_ADMIN_PASSWORD
if (!email || !password) throw new Error('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set')

const payload = await getPayload({ config: configPromise })
const log = (msg: string) => payload.logger.info(`Seed: ${msg}`)

// Deterministic pseudo-random generator: the same seed always gives the same demo.
let state = 20261203
const rand = () => {
  state = (state * 1664525 + 1013904223) % 4294967296
  return state / 4294967296
}
const pick = <T,>(list: readonly T[]) => list[Math.floor(rand() * list.length)]
const token = () => Array.from({ length: 24 }, () => Math.floor(rand() * 16).toString(16)).join('')

const FIRST = ['Camille', 'Léa', 'Hugo', 'Inès', 'Louis', 'Chloé', 'Nathan', 'Manon', 'Jules', 'Sarah', 'Adam', 'Emma', 'Lucas', 'Jade', 'Yanis', 'Lina', 'Théo', 'Alice', 'Rayan', 'Zoé']
const LAST = ['Martin', 'Bernard', 'Durand', 'Lefèvre', 'Moreau', 'Laurent', 'Garnier', 'Rousseau', 'Faure', 'Mercier', 'Blanc', 'Guérin', 'Chevalier', 'Morel', 'Fontaine']
const person = () => {
  const first = pick(FIRST)
  const last = pick(LAST)
  const slug = `${first}.${last}`.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  return { name: `${first} ${last}`, email: `${slug}@exemple.test` }
}

const COMPANIES = {
  luxe: ['Maison Orsenne (fictive)', 'Atelier Vauclair (fictif)', 'Parfums Delastre (fictif)', 'Joaillerie Montval (fictive)'],
  btp: ['Bâtir Seine-Ouest (fictif)', 'Constructions Arvel (fictif)', 'Réseaux Duvignac (fictif)', 'Génie Civil Marlière (fictif)'],
}

// --- Wipe ---------------------------------------------------------------------------------
const WIPE: CollectionSlug[] = [
  'evaluations',
  'registrations',
  'quote-requests',
  'contact-messages',
  'sessions',
  'courses',
  'products',
  'references',
  'sectors',
]
for (const collection of WIPE) {
  await payload.delete({ collection, where: { id: { exists: true } } })
}
log('demo collections wiped')

// --- Admin --------------------------------------------------------------------------------
const existing = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
if (existing.docs.length === 0) {
  await payload.create({ collection: 'users', data: { email, password, name: 'Administrateur démo' } })
  log(`admin account created (${email})`)
}

// --- Sectors ------------------------------------------------------------------------------
const sectorIds: Record<string, number> = {}
for (const s of SECTORS) {
  const doc = await payload.create({ collection: 'sectors', data: { ...s, challenges: s.challenges.map((c) => ({ ...c })) } })
  sectorIds[s.slug] = doc.id
}

// --- References ---------------------------------------------------------------------------
for (const [i, r] of REFERENCES.entries()) {
  await payload.create({
    collection: 'references',
    data: { name: r.name, order: i, sectors: r.sectors.map((s) => sectorIds[s]) },
  })
}

// --- Courses ------------------------------------------------------------------------------
const courseIds: Record<string, number> = {}
for (const c of COURSES) {
  const doc = await payload.create({
    collection: 'courses',
    data: {
      title: c.title,
      shortTitle: c.shortTitle,
      slug: c.slug,
      order: c.order,
      featured: c.featured ?? false,
      theme: c.theme,
      sectors: c.sectors.map((s) => sectorIds[s]),
      modalities: c.modalities,
      summary: c.summary,
      audience: c.audience,
      program: c.program.map((item) => ({ item })),
      prerequisites: c.prerequisites,
      objectives: c.objectives.map((item) => ({ item })),
      recognition: c.recognition,
      duration: c.duration,
      durationHours: c.durationHours,
      teachingModes: c.teachingModes,
      methods: c.methods,
      funding: QUALIOPI_COMMON.FUNDING,
      accessDelay: QUALIOPI_COMMON.ACCESS_DELAY,
      pricing: QUALIOPI_COMMON.pricing(c.priceFrom),
      priceFrom: c.priceFrom,
      contacts: QUALIOPI_COMMON.CONTACTS,
      assessment: c.assessment,
      accessibility: QUALIOPI_COMMON.ACCESSIBILITY,
    },
  })
  courseIds[c.slug] = doc.id
}
log(`${COURSES.length} courses`)

// --- Sessions -----------------------------------------------------------------------------
const at = (date: string, hour: number) => new Date(`${date}T${String(hour).padStart(2, '0')}:00:00+01:00`).toISOString()
const addDays = (date: string, days: number) => {
  const d = new Date(`${date}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}
const dayCount = (hours: number) => Math.max(1, Math.round(hours / 7))

async function createSession(slug: string, date: string, opts: { capacity?: number; completed?: boolean; location?: string } = {}) {
  const c = COURSES.find((x) => x.slug === slug)!
  const days = dayCount(c.durationHours)
  return payload.create({
    collection: 'sessions',
    data: {
      course: courseIds[slug],
      startDate: at(date, 9),
      endDate: at(addDays(date, days - 1), c.durationHours < 7 ? 12 : 17),
      location: opts.location ?? 'Trappes (78) · nos locaux',
      capacity: opts.capacity ?? 10,
      status: opts.completed ? 'completed' : 'open',
    },
  })
}

// Upcoming inter-company sessions (dates of demonstration)
const UPCOMING: [string, string[]][] = [
  ['sst-sauveteur-secouriste-du-travail', ['2027-01-14', '2027-02-11', '2027-03-18']],
  ['mac-sst-maintien-et-actualisation', ['2027-01-21', '2027-03-04']],
  ['psc1-prevention-et-secours-civiques', ['2027-02-04']],
  ['habilitation-electrique-b0-h0-h0v', ['2027-01-19', '2027-02-23']],
  ['habilitation-electrique-bs-be-manoeuvre', ['2027-02-15']],
  ['equipier-de-premiere-intervention', ['2027-01-28', '2027-03-11']],
]
const upcoming: { id: number; slug: string; capacity: number }[] = []
for (const [slug, dates] of UPCOMING) {
  for (const date of dates) {
    const s = await createSession(slug, date)
    upcoming.push({ id: s.id, slug, capacity: s.capacity })
  }
}

// Past sessions with results and evaluations (rolling 12-month window)
const PAST: [string, string, number][] = [
  ['sst-sauveteur-secouriste-du-travail', '2026-02-12', 9],
  ['sst-sauveteur-secouriste-du-travail', '2026-05-21', 10],
  ['sst-sauveteur-secouriste-du-travail', '2026-09-17', 8],
  ['sst-sauveteur-secouriste-du-travail', '2026-11-19', 8],
  ['mac-sst-maintien-et-actualisation', '2026-04-09', 9],
  ['mac-sst-maintien-et-actualisation', '2026-10-08', 7],
  ['habilitation-electrique-b0-h0-h0v', '2026-06-16', 10],
  ['habilitation-electrique-b0-h0-h0v', '2026-10-20', 8],
  ['habilitation-electrique-bs-be-manoeuvre', '2026-09-28', 6],
  ['equipier-de-premiere-intervention', '2026-03-26', 12],
  ['evacuation-guide-file-serre-file', '2026-07-02', 11],
  ['psc1-prevention-et-secours-civiques', '2026-05-07', 9],
  ['gestes-qui-sauvent', '2026-06-04', 10],
  ['ari-appareil-respiratoire-isolant', '2026-08-27', 7],
  // Below the publication threshold on purpose: shows "x réponses, publication à partir de 5"
  ['premiers-secours-en-realite-virtuelle', '2026-11-05', 5],
]

const score = () => {
  const r = rand()
  return r < 0.78 ? 5 : r < 0.97 ? 4 : 3
}
const COMMENTS = [
  'Formateur très clair, exemples concrets.',
  'Beaucoup de pratique, c’est ce qu’il faut.',
  'Très adapté à notre environnement de travail.',
  'Excellente séance, rythme soutenu.',
  '',
  '',
]

let evaluations = 0
for (const [index, [slug, date, attendees]] of PAST.entries()) {
  const c = COURSES.find((x) => x.slug === slug)!
  const s = await createSession(slug, date, { capacity: Math.max(10, attendees) })
  // Realistic variation: an occasional early departure or failed assessment
  const completers = attendees - (index % 5 === 2 ? 1 : 0)
  const passed = c.certifying ? completers - (index % 3 === 0 ? 1 : 0) : 0
  const sentAt = new Date(s.endDate)
  sentAt.setHours(sentAt.getHours() + 2)
  await payload.update({
    collection: 'sessions',
    id: s.id,
    data: {
      status: 'completed',
      attendees,
      completers,
      assessed: c.certifying ? completers : 0,
      passed,
      evaluationsSentAt: sentAt.toISOString(),
    },
  })
  const isDemoSession = index === 3 // SST, 19/11/2026: holds the demo link
  for (let p = 0; p < attendees; p++) {
    const who = person()
    const demo = isDemoSession && p === 0
    const answered = !demo && (isDemoSession ? p < attendees - 2 : rand() < 0.88)
    await payload.create({
      collection: 'evaluations',
      data: {
        token: demo ? DEMO_EVALUATION_TOKEN : token(),
        course: courseIds[slug],
        session: s.id,
        participantName: demo ? 'Camille Durand' : who.name,
        participantEmail: demo ? 'camille.durand@exemple.test' : who.email,
        sentAt: sentAt.toISOString(),
        status: answered ? 'completed' : 'pending',
        ...(answered
          ? {
              trainer: score(),
              content: score(),
              means: score(),
              comment: pick(COMMENTS) || undefined,
              completedAt: new Date(sentAt.getTime() + (1 + Math.floor(rand() * 72)) * 3600_000).toISOString(),
            }
          : {}),
      },
    })
    evaluations++
  }
}
// A session completed last week whose evaluation links are still to send (dashboard demo)
{
  const s = await createSession('mac-sst-maintien-et-actualisation', '2026-11-26')
  await payload.update({ collection: 'sessions', id: s.id, data: { status: 'completed', attendees: 6, completers: 6, assessed: 6, passed: 6 } })
  const contact = person()
  await payload.create({
    collection: 'registrations',
    data: {
      createdAt: new Date('2026-11-02T10:12:00Z').toISOString(),
      session: s.id,
      course: courseIds['mac-sst-maintien-et-actualisation'],
      status: 'confirmed',
      company: COMPANIES.btp[0],
      sector: 'btp',
      contactName: contact.name,
      contactEmail: contact.email,
      participants: Array.from({ length: 6 }, () => person()),
      cgvAcceptedAt: new Date('2026-11-02').toISOString(),
      isDemo: true,
    },
  })
}
log(`${upcoming.length} upcoming + ${PAST.length} completed sessions, ${evaluations} evaluations`)

// --- Registrations on upcoming sessions ---------------------------------------------------
const STATUSES = ['confirmed', 'confirmed', 'new', 'confirmed', 'cancelled'] as const
/** Demo requests are spread over the past weeks (relative to the seed run). */
const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000 - Math.floor(rand() * 8) * 3_600_000).toISOString()
const QUOTE_AGE: Record<string, [number, number]> = { new: [0, 3], 'in-progress': [4, 10], sent: [8, 21], won: [20, 45], lost: [20, 45] }

let registrations = 0
for (const [i, s] of upcoming.entries()) {
  const c = COURSES.find((x) => x.slug === s.slug)!
  const sector = c.sectors.includes('luxe') && (i % 2 === 0 || !c.sectors.includes('btp')) ? 'luxe' : 'btp'
  // Fill between ~20 % and ~90 % of each session, the first SST session almost full
  const target = i === 0 ? s.capacity - 2 : Math.max(1, Math.round(s.capacity * (0.2 + rand() * 0.6)))
  let filled = 0
  let n = 0
  while (filled < target) {
    const size = Math.min(target - filled, 1 + Math.floor(rand() * 3))
    const contact = person()
    const createdAt = daysAgo(1 + Math.floor(rand() * 40))
    await payload.create({
      collection: 'registrations',
      data: {
        createdAt,
        session: s.id,
        course: courseIds[s.slug],
        status: STATUSES[(i + n) % STATUSES.length] === 'cancelled' && n === 0 ? 'confirmed' : STATUSES[(i + n) % STATUSES.length],
        company: pick(COMPANIES[sector]),
        sector,
        contactName: contact.name,
        contactEmail: contact.email,
        participants: Array.from({ length: size }, () => person()),
        cgvAcceptedAt: createdAt,
        isDemo: true,
      },
    })
    filled += size
    n++
    registrations++
  }
}
log(`${registrations} registrations`)

// --- Products -----------------------------------------------------------------------------
const productIds: Record<string, number> = {}
for (const [i, p] of PRODUCTS.entries()) {
  const doc = await payload.create({ collection: 'products', data: { ...p, order: i } })
  productIds[p.slug] = doc.id
}
log(`${PRODUCTS.length} products`)

// --- Quote requests -----------------------------------------------------------------------
const QUOTES = [
  { type: 'formation', status: 'new', sector: 'luxe', course: 'sst-sauveteur-secouriste-du-travail', participants: 8, message: 'Formation SST pour l’équipe d’une boutique, de préférence un lundi.' },
  { type: 'formation', status: 'in-progress', sector: 'btp', course: 'habilitation-electrique-b0-h0-h0v', participants: 12, message: 'Deux groupes de compagnons, sur notre base vie.' },
  { type: 'formation', status: 'sent', sector: 'luxe', course: 'evacuation-guide-file-serre-file', participants: 10, message: 'Guides-file et serre-files pour notre flagship.' },
  { type: 'formation', status: 'won', sector: 'btp', course: 'ari-appareil-respiratoire-isolant', participants: 6, message: '' },
  { type: 'formation', status: 'lost', sector: 'btp', course: 'mac-sst-maintien-et-actualisation', participants: 5, message: '' },
  { type: 'sur-mesure', status: 'new', sector: 'luxe', packComponents: ['journee-securite', 'creation-pedagogique'], message: 'Journée sécurité pour 120 collaborateurs du siège, avec ateliers tournants.' },
  { type: 'sur-mesure', status: 'in-progress', sector: 'btp', packComponents: ['postes-de-secours', 'hydrants'], message: 'Chantier de 18 mois : poste de secours et vérification des hydrants.' },
  { type: 'sur-mesure', status: 'sent', sector: 'luxe', packComponents: ['accompagnement', 'referentiels'], message: 'Structurer notre plan de formation sécurité sur 3 ans.' },
  { type: 'boutique', status: 'new', sector: 'btp', items: [['trousse-de-secours', 10], ['garrot-tourniquet', 10]], message: '' },
  { type: 'boutique', status: 'sent', sector: 'luxe', items: [['defibrillateur-defibtech-lifeline', 2]], message: 'Un défibrillateur pour chacune de nos deux boutiques.' },
] as const

for (const q of QUOTES) {
  const contact = person()
  const [min, max] = QUOTE_AGE[q.status]
  await payload.create({
    collection: 'quote-requests',
    data: {
      createdAt: daysAgo(min + Math.floor(rand() * (max - min + 1))),
      type: q.type,
      status: q.status,
      sector: q.sector,
      company: pick(COMPANIES[q.sector]),
      contactName: contact.name,
      email: contact.email,
      course: 'course' in q ? courseIds[q.course] : undefined,
      participants: 'participants' in q ? q.participants : undefined,
      packComponents: 'packComponents' in q ? [...q.packComponents] : undefined,
      items: 'items' in q ? q.items.map(([slug, quantity]) => ({ product: productIds[slug], quantity })) : undefined,
      message: q.message || undefined,
      isDemo: true,
    },
  })
}
log(`${QUOTES.length} quote requests`)

await payload.create({
  collection: 'contact-messages',
  data: {
    name: 'Inès Moreau',
    company: 'Maison Orsenne (fictive)',
    email: 'ines.moreau@exemple.test',
    subject: 'Disponibilités en février',
    message: 'Bonjour, avez-vous des disponibilités pour une session intra en février ?',
  },
})

log(`done. Demo evaluation link: /evaluation/${DEMO_EVALUATION_TOKEN}`)
process.exit(0)
