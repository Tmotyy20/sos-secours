/** Shared select options (CMS + site filters). Values are stable slugs, labels are French. */

export const THEMES = [
  { value: 'secourisme', label: 'Secourisme' },
  { value: 'incendie', label: 'Incendie et évacuation' },
  { value: 'electrique', label: 'Risque électrique' },
  { value: 'innovation', label: 'Réalité virtuelle' },
] as const

export const MODALITIES = [
  { value: 'inter', label: 'Inter-entreprises' },
  { value: 'intra', label: 'Intra-entreprise' },
] as const

export const PACK_COMPONENTS = [
  { value: 'referentiels', label: 'Référentiels de formation' },
  { value: 'postes-de-secours', label: 'Postes de secours' },
  { value: 'journee-securite', label: 'Journée sécurité' },
  { value: 'creation-pedagogique', label: 'Création pédagogique' },
  { value: 'accompagnement', label: 'Accompagnement' },
  { value: 'hydrants', label: 'Vérification des hydrants' },
] as const

export const QUOTE_TYPES = [
  { value: 'formation', label: 'Formation' },
  { value: 'sur-mesure', label: 'Sur mesure' },
  { value: 'boutique', label: 'Boutique' },
] as const

export const QUOTE_STATUSES = [
  { value: 'new', label: 'Nouveau' },
  { value: 'in-progress', label: 'En cours' },
  { value: 'sent', label: 'Devis envoyé' },
  { value: 'won', label: 'Accepté' },
  { value: 'lost', label: 'Refusé' },
] as const

export const REGISTRATION_STATUSES = [
  { value: 'new', label: 'À traiter' },
  { value: 'confirmed', label: 'Confirmée' },
  { value: 'cancelled', label: 'Annulée' },
] as const

export const SECTOR_CHOICES = [
  { value: 'luxe', label: 'Luxe' },
  { value: 'btp', label: 'BTP' },
  { value: 'autre', label: 'Autre secteur' },
] as const

export const labelOf = (
  options: readonly { value: string; label: string }[],
  value: string | null | undefined,
) => options.find((o) => o.value === value)?.label ?? value ?? ''

export const values = (options: readonly { value: string }[]) => options.map((o) => o.value)
