import type { Metadata } from 'next'
import Link from 'next/link'

import { EvaluationForm } from '@/components/forms/EvaluationForm'
import { Container } from '@/components/ui/Layout'
import { formatDate } from '@/lib/format'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Évaluation de votre formation' }

type Props = { params: Promise<{ token: string }> }

export default async function EvaluationPage({ params }: Props) {
  const { token } = await params
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'evaluations', where: { token: { equals: token } }, limit: 1, depth: 1 })
  const evaluation = docs[0]
  const course = evaluation && typeof evaluation.course === 'object' ? evaluation.course : null
  const session = evaluation && typeof evaluation.session === 'object' ? evaluation.session : null

  return (
    <Container className="max-w-3xl! pt-28 pb-20 sm:pt-36 sm:pb-28">
      <p className="eyebrow">Évaluation de fin de formation</p>
      {!evaluation || !course ? (
        <>
          <h1 className="mt-4 text-title">Lien non valide</h1>
          <p className="mt-6 text-ink-soft">Ce lien d’évaluation n’existe pas. Vérifiez l’adresse reçue par e-mail ou <Link href="/contact" className="link-underline">contactez-nous</Link>.</p>
        </>
      ) : evaluation.status === 'completed' ? (
        <>
          <h1 className="mt-4 text-title">Évaluation déjà enregistrée</h1>
          <p className="mt-6 text-ink-soft" data-testid="evaluation-used">
            Ce lien a déjà été utilisé{evaluation.completedAt ? ` le ${formatDate(evaluation.completedAt)}` : ''}. Chaque lien ne sert qu’une fois. Merci pour votre retour sur la formation « {course.title} ».
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-4 text-title">{course.title}</h1>
          <p className="mt-4 text-ink-soft">
            Bonjour {evaluation.participantName.split(' ')[0]}, merci de prendre une minute pour évaluer votre session
            {session ? ` du ${formatDate(session.startDate)}` : ''}. Notez chaque critère de 1 à 5.
          </p>
          <div className="mt-12"><EvaluationForm token={token} courseSlug={course.slug} /></div>
        </>
      )}
    </Container>
  )
}
