import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: { group: 'Contenus' },
  access: { read: () => true },
  fields: [{ name: 'alt', label: 'Texte alternatif', type: 'text', required: true }],
  upload: true,
}
