import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access'

export const References: CollectionConfig = {
  slug: 'references',
  labels: { singular: 'Référence', plural: 'Références' },
  admin: { useAsTitle: 'name', group: 'Contenus', defaultColumns: ['name', 'sectors', 'order'] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'Organisation', type: 'text', required: true },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
    {
      name: 'sectors',
      label: 'Secteurs',
      type: 'relationship',
      relationTo: 'sectors',
      hasMany: true,
      admin: { description: 'Utilisé pour la sélection affichée sur les pages secteurs.' },
    },
    { name: 'logo', label: 'Logo (si autorisé)', type: 'upload', relationTo: 'media' },
    {
      name: 'displayApproved',
      label: 'Affichage autorisé par écrit',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
