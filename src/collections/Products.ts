import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access'

export const PRODUCT_CATEGORIES = [
  { value: 'secours', label: 'Premiers secours' },
  { value: 'defibrillation', label: 'Défibrillation' },
  { value: 'incendie', label: 'Incendie et évacuation' },
  { value: 'pedagogie', label: 'Matériel pédagogique' },
] as const

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Produit', plural: 'Produits' },
  admin: { useAsTitle: 'name', group: 'Boutique', defaultColumns: ['name', 'category', 'priceHT', 'minQuantity'] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    { name: 'slug', label: 'Identifiant d’URL', type: 'text', required: true, unique: true, index: true },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
    { name: 'category', label: 'Catégorie', type: 'select', required: true, options: [...PRODUCT_CATEGORIES] },
    { name: 'reference', label: 'Référence', type: 'text' },
    { name: 'summary', label: 'Accroche', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true },
    {
      name: 'priceHT',
      label: 'Prix unitaire HT (€)',
      type: 'number',
      min: 0,
      admin: { description: 'Uniquement si le prix est confirmé par SOS SECOURS. Sinon « Sur devis ».' },
    },
    { name: 'minQuantity', label: 'Quantité minimale', type: 'number', min: 1, defaultValue: 1 },
    { name: 'image', label: 'Photo', type: 'upload', relationTo: 'media' },
  ],
}
