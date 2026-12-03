import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access'

export const Sessions: CollectionConfig = {
  slug: 'sessions',
  labels: { singular: 'Session', plural: 'Sessions' },
  admin: {
    useAsTitle: 'label',
    group: 'Catalogue',
    defaultColumns: ['label', 'course', 'startDate', 'capacity', 'status'],
  },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: 'startDate',
  fields: [
    { name: 'label', label: 'Libellé', type: 'text', admin: { readOnly: true } },
    { name: 'course', label: 'Formation', type: 'relationship', relationTo: 'courses', required: true, index: true },
    { name: 'startDate', label: 'Début', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'endDate', label: 'Fin', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'location', label: 'Lieu', type: 'text', required: true },
    { name: 'capacity', label: 'Places', type: 'number', required: true, min: 1 },
    {
      name: 'status',
      label: 'Statut',
      type: 'select',
      required: true,
      defaultValue: 'open',
      options: [
        { value: 'open', label: 'Ouverte aux inscriptions' },
        { value: 'closed', label: 'Complète ou fermée' },
        { value: 'completed', label: 'Réalisée' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Résultats (après la session)',
      fields: [
        { name: 'attendees', label: 'Participants présents', type: 'number', min: 0 },
        { name: 'completers', label: 'Participants ayant suivi toute la formation', type: 'number', min: 0 },
        { name: 'assessed', label: 'Participants évalués (certifiant)', type: 'number', min: 0 },
        { name: 'passed', label: 'Participants reçus', type: 'number', min: 0 },
        { name: 'evaluationsSentAt', label: 'Évaluations envoyées le', type: 'date', admin: { readOnly: true } },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, req }) => {
        // Readable label for admin lists: "SST · 12/01/2027"
        if (data.course && data.startDate) {
          const courseId = typeof data.course === 'object' ? data.course.id : data.course
          const course = await req.payload.findByID({ collection: 'courses', id: courseId, depth: 0, req })
          const date = new Date(data.startDate).toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' })
          data.label = `${course.shortTitle || course.title} · ${date}`
        }
        return data
      },
    ],
  },
}
