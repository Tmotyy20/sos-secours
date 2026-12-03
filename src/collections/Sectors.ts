import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access'

export const Sectors: CollectionConfig = {
  slug: 'sectors',
  labels: { singular: 'Secteur', plural: 'Secteurs' },
  admin: { useAsTitle: 'name', group: 'Catalogue', defaultColumns: ['name', 'slug', 'order'] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    { name: 'slug', label: 'Identifiant d’URL', type: 'text', required: true, unique: true, index: true },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
    { name: 'tagline', label: 'Accroche', type: 'text', required: true },
    { name: 'intro', label: 'Introduction', type: 'textarea', required: true },
    {
      name: 'challenges',
      label: 'Enjeux',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', label: 'Titre', type: 'text', required: true },
        { name: 'text', label: 'Texte', type: 'textarea', required: true },
      ],
    },
  ],
}
