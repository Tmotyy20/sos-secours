import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access'
import { MODALITIES, THEMES } from '../lib/options'

/**
 * Training course. Every Qualiopi field (CLAUDE.md §8) is required: a course cannot be saved,
 * hence not published, while one of them is missing.
 */
export const Courses: CollectionConfig = {
  slug: 'courses',
  labels: { singular: 'Formation', plural: 'Formations' },
  admin: {
    useAsTitle: 'title',
    group: 'Catalogue',
    defaultColumns: ['title', 'theme', 'featured', 'updatedAt'],
  },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: 'order',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Présentation',
          fields: [
            { name: 'title', label: 'Intitulé', type: 'text', required: true },
            { name: 'shortTitle', label: 'Intitulé court', type: 'text' },
            {
              name: 'slug',
              label: 'Identifiant d’URL',
              type: 'text',
              required: true,
              unique: true,
              index: true,
            },
            { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
            { name: 'featured', label: 'Formation phare (accueil)', type: 'checkbox' },
            {
              name: 'theme',
              label: 'Thème',
              type: 'select',
              required: true,
              options: [...THEMES],
            },
            {
              name: 'sectors',
              label: 'Secteurs',
              type: 'relationship',
              relationTo: 'sectors',
              hasMany: true,
              required: true,
            },
            {
              name: 'modalities',
              label: 'Modalités',
              type: 'select',
              hasMany: true,
              required: true,
              options: [...MODALITIES],
            },
            { name: 'summary', label: 'Résumé', type: 'textarea', required: true },
            { name: 'audience', label: 'Public visé', type: 'textarea', required: true },
            {
              name: 'program',
              label: 'Programme',
              type: 'array',
              minRows: 1,
              fields: [{ name: 'item', label: 'Point', type: 'text', required: true }],
            },
            { name: 'image', label: 'Photo', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Informations Qualiopi',
          description: 'Tous ces champs sont obligatoires (référentiel national qualité).',
          fields: [
            { name: 'prerequisites', label: 'Prérequis', type: 'textarea', required: true },
            {
              name: 'objectives',
              label: 'Objectifs',
              type: 'array',
              required: true,
              minRows: 1,
              fields: [{ name: 'item', label: 'Objectif', type: 'text', required: true }],
            },
            { name: 'recognition', label: 'Type de reconnaissance', type: 'textarea', required: true },
            { name: 'duration', label: 'Durée', type: 'text', required: true },
            { name: 'durationHours', label: 'Durée (heures)', type: 'number', required: true },
            { name: 'teachingModes', label: 'Modalités pédagogiques', type: 'textarea', required: true },
            { name: 'methods', label: 'Méthodes mobilisées', type: 'textarea', required: true },
            { name: 'funding', label: 'Modalités de financement', type: 'textarea', required: true },
            { name: 'accessDelay', label: 'Délais d’accès', type: 'textarea', required: true },
            { name: 'pricing', label: 'Tarifs', type: 'textarea', required: true },
            {
              name: 'priceFrom',
              label: 'Prix indicatif par participant (€ HT)',
              type: 'number',
              admin: { description: 'Laisser vide pour afficher « Sur devis ».' },
            },
            { name: 'contacts', label: 'Contacts', type: 'textarea', required: true },
            { name: 'assessment', label: 'Modalités d’évaluation', type: 'textarea', required: true },
            { name: 'accessibility', label: 'Accessibilité handicap', type: 'textarea', required: true },
          ],
        },
      ],
    },
  ],
}
