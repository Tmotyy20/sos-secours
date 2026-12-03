import type { CollectionConfig } from 'payload'

import { isStaff } from '../access'

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  labels: { singular: 'Message de contact', plural: 'Messages de contact' },
  admin: { useAsTitle: 'subject', group: 'Demandes', defaultColumns: ['subject', 'name', 'handled', 'createdAt'] },
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: '-createdAt',
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    { name: 'company', label: 'Entreprise', type: 'text' },
    { name: 'email', label: 'E-mail', type: 'email', required: true },
    { name: 'phone', label: 'Téléphone', type: 'text' },
    { name: 'subject', label: 'Objet', type: 'text', required: true },
    { name: 'message', label: 'Message', type: 'textarea', required: true },
    { name: 'handled', label: 'Traité', type: 'checkbox', defaultValue: false },
  ],
}
