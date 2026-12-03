import type { CollectionConfig } from 'payload'

import { isStaff } from '../access'

const score = (name: string, label: string) => ({
  name,
  label,
  type: 'number' as const,
  min: 1,
  max: 5,
  admin: { readOnly: true },
})

/**
 * One evaluation per participant, opened through a unique single-use link.
 * Scores are only written by the participant's submission: never typed by staff.
 */
export const Evaluations: CollectionConfig = {
  slug: 'evaluations',
  labels: { singular: 'Évaluation', plural: 'Évaluations' },
  admin: {
    useAsTitle: 'participantName',
    group: 'Qualité',
    defaultColumns: ['participantName', 'course', 'status', 'completedAt'],
  },
  access: { read: isStaff, create: isStaff, update: () => false, delete: isStaff },
  defaultSort: '-createdAt',
  fields: [
    { name: 'token', label: 'Jeton', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true } },
    { name: 'course', label: 'Formation', type: 'relationship', relationTo: 'courses', required: true, index: true },
    { name: 'session', label: 'Session', type: 'relationship', relationTo: 'sessions', required: true },
    { name: 'participantName', label: 'Participant', type: 'text', required: true },
    { name: 'participantEmail', label: 'E-mail', type: 'email', required: true },
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { value: 'pending', label: 'En attente' },
        { value: 'completed', label: 'Complétée' },
      ],
      admin: { readOnly: true },
    },
    { name: 'sentAt', label: 'Envoyée le', type: 'date', required: true, admin: { readOnly: true } },
    score('trainer', 'L’équipe et le formateur'),
    score('content', 'Le contenu pédagogique'),
    score('means', 'Les moyens et le matériel'),
    { name: 'comment', label: 'Commentaire', type: 'textarea', admin: { readOnly: true } },
    { name: 'completedAt', label: 'Complétée le', type: 'date', admin: { readOnly: true } },
  ],
}
