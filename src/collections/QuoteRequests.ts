import type { CollectionConfig } from 'payload'

import { isStaff } from '../access'
import { PACK_COMPONENTS, QUOTE_STATUSES, QUOTE_TYPES, SECTOR_CHOICES } from '../lib/options'

export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  labels: { singular: 'Demande de devis', plural: 'Demandes de devis' },
  admin: {
    useAsTitle: 'company',
    group: 'Demandes',
    defaultColumns: ['company', 'type', 'status', 'createdAt'],
  },
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: '-createdAt',
  fields: [
    { name: 'type', label: 'Type', type: 'select', required: true, options: [...QUOTE_TYPES] },
    { name: 'status', label: 'Statut', type: 'select', required: true, defaultValue: 'new', options: [...QUOTE_STATUSES] },
    { name: 'company', label: 'Entreprise', type: 'text', required: true },
    { name: 'sector', label: 'Secteur', type: 'select', options: [...SECTOR_CHOICES] },
    { name: 'contactName', label: 'Contact', type: 'text', required: true },
    { name: 'email', label: 'E-mail', type: 'email', required: true },
    { name: 'phone', label: 'Téléphone', type: 'text' },
    { name: 'course', label: 'Formation', type: 'relationship', relationTo: 'courses' },
    { name: 'participants', label: 'Nombre de participants', type: 'number', min: 1 },
    { name: 'packComponents', label: 'Pack sur mesure', type: 'select', hasMany: true, options: [...PACK_COMPONENTS] },
    {
      name: 'items',
      label: 'Matériel demandé',
      type: 'array',
      fields: [
        { name: 'product', label: 'Produit', type: 'relationship', relationTo: 'products', required: true },
        { name: 'quantity', label: 'Quantité', type: 'number', required: true, min: 1 },
      ],
    },
    { name: 'message', label: 'Message', type: 'textarea' },
    { name: 'isDemo', label: 'Donnée de démonstration', type: 'checkbox', defaultValue: false },
  ],
}
