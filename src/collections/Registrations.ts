import type { CollectionConfig } from 'payload'

import { isStaff } from '../access'
import { REGISTRATION_STATUSES, SECTOR_CHOICES } from '../lib/options'

export const Registrations: CollectionConfig = {
  slug: 'registrations',
  labels: { singular: 'Inscription', plural: 'Inscriptions' },
  admin: {
    useAsTitle: 'company',
    group: 'Demandes',
    defaultColumns: ['company', 'session', 'status', 'createdAt'],
  },
  // Created only by the site's server actions (validated server-side); read by staff.
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: '-createdAt',
  fields: [
    { name: 'session', label: 'Session', type: 'relationship', relationTo: 'sessions', required: true, index: true },
    { name: 'course', label: 'Formation', type: 'relationship', relationTo: 'courses', required: true },
    { name: 'status', label: 'Statut', type: 'select', required: true, defaultValue: 'new', options: [...REGISTRATION_STATUSES] },
    { name: 'company', label: 'Entreprise', type: 'text', required: true },
    { name: 'sector', label: 'Secteur', type: 'select', options: [...SECTOR_CHOICES] },
    { name: 'contactName', label: 'Contact', type: 'text', required: true },
    { name: 'contactEmail', label: 'E-mail', type: 'email', required: true },
    { name: 'contactPhone', label: 'Téléphone', type: 'text' },
    {
      name: 'participants',
      label: 'Participants',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        { name: 'name', label: 'Nom', type: 'text', required: true },
        { name: 'email', label: 'E-mail', type: 'email', required: true },
      ],
    },
    { name: 'adaptationNeeds', label: 'Besoins d’adaptation', type: 'textarea' },
    { name: 'cgvAcceptedAt', label: 'CGV acceptées le', type: 'date', required: true },
    { name: 'isDemo', label: 'Donnée de démonstration', type: 'checkbox', defaultValue: false },
  ],
}
