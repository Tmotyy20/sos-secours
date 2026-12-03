/** Company facts, from the current site (relevé du 03/12/2026, CLAUDE.md §3). */
export const SITE = {
  name: 'SOS SECOURS',
  address: { street: '29 avenue Georges Politzer', postcode: '78190', city: 'Trappes' },
  phone: '01 82 20 01 01',
  phoneHref: '+33182200101',
  email: 'contact@sos-secours.fr',
  hours: 'Du lundi au vendredi, de 9 h à 18 h',
  nda: 'Enregistré sous le numéro 11 78 80819 78. Cet enregistrement ne vaut pas agrément de l’État.',
} as const

/** Address that receives internal notifications. POC: a test address, captured by Mailpit. */
export const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'equipe@sos-secours.test'

export const NAV = [
  { href: '/formations', label: 'Formations' },
  { href: '/sur-mesure', label: 'Sur mesure' },
  { href: '/boutique', label: 'Boutique' },
  { href: '/references', label: 'Références' },
  { href: '/qualite', label: 'Qualité' },
  { href: '/contact', label: 'Contact' },
] as const

export const LEGAL_LINKS = [
  { href: '/informations/mentions-legales', label: 'Mentions légales' },
  { href: '/informations/cgv', label: 'CGV' },
  { href: '/informations/confidentialite', label: 'Confidentialité' },
  { href: '/informations/cookies', label: 'Cookies' },
  { href: '/informations/reglement-interieur', label: 'Règlement intérieur' },
  { href: '/informations/accessibilite', label: 'Accessibilité' },
] as const
