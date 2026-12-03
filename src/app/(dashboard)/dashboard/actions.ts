'use server'

import { randomBytes } from 'node:crypto'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

import { requireStaff } from '@/lib/dashboard'
import { absoluteUrl, sendMail } from '@/lib/email'
import { formatDate } from '@/lib/format'

/**
 * Closes a completed session's feedback loop: one unique, single-use evaluation link per participant
 * (from the session's non-cancelled registrations), sent by e-mail.
 */
export async function sendEvaluations(form: FormData) {
  const { payload } = await requireStaff()
  const sessionId = Number(form.get('session'))
  const session = await payload.findByID({ collection: 'sessions', id: sessionId, depth: 1 })
  if (session.status !== 'completed' || session.evaluationsSentAt) return
  const course = typeof session.course === 'object' ? session.course : null
  if (!course) return

  const { docs: registrations } = await payload.find({
    collection: 'registrations',
    where: { and: [{ session: { equals: session.id } }, { status: { not_equals: 'cancelled' } }] },
    pagination: false,
    depth: 0,
  })
  const origin = (await headers()).get('origin')
  const sentAt = new Date().toISOString()
  for (const p of registrations.flatMap((r) => r.participants ?? [])) {
    const token = randomBytes(18).toString('base64url')
    await payload.create({
      collection: 'evaluations',
      data: { token, course: course.id, session: session.id, participantName: p.name, participantEmail: p.email, sentAt, status: 'pending' },
    })
    await sendMail(payload, p.email, `Votre avis sur la formation « ${course.title} »`, 'Comment s’est passée votre formation ?', [
      `Bonjour ${p.name.split(' ')[0]},`,
      `Vous avez suivi la formation « ${course.title} » le ${formatDate(session.startDate)}. Votre avis nous aide à progresser : trois notes, une minute.`,
      'Ce lien est personnel et ne peut être utilisé qu’une fois.',
    ], { href: absoluteUrl(`/evaluation/${token}`, origin), label: 'Évaluer la formation' })
  }
  await payload.update({ collection: 'sessions', id: session.id, data: { evaluationsSentAt: sentAt } })
  revalidatePath('/dashboard')
}
