/**
 * Sectors, references and products. Facts come from the current site (CLAUDE.md §3).
 * Unknown product details stay marked [À CONFIRMER CLIENT : …]. Only one price is known (Resqme).
 */

export const SECTORS = [
  {
    slug: 'luxe',
    name: 'Luxe',
    order: 1,
    tagline: 'Protéger les équipes, la clientèle et les lieux d’exception, sans rompre l’expérience.',
    intro:
      'Boutiques, ateliers, manufactures, sièges et lieux de patrimoine accueillent un public exigeant et des collaborateurs aux métiers rares. La sécurité y est attendue, mais elle doit rester discrète, précise et irréprochable.',
    challenges: [
      {
        title: 'Une clientèle présente à tout moment',
        text: 'Un malaise en boutique ou une évacuation en présence de clients se gère avec calme et méthode : chaque collaborateur doit savoir quoi faire et quoi dire.',
      },
      {
        title: 'Des savoir-faire à préserver',
        text: 'Ateliers et manufactures concentrent des gestes rares. Prévenir l’accident, c’est aussi protéger un savoir-faire et la continuité de la production.',
      },
      {
        title: 'Des événements à haute visibilité',
        text: 'Lancements, défilés, soirées : un dispositif de secours adapté permet de recevoir en toute sérénité.',
      },
      {
        title: 'Une exigence de qualité mesurée',
        text: 'Formations au calendrier de vos équipes, formateurs issus du monde de l’urgence, satisfaction mesurée après chaque session.',
      },
    ],
  },
  {
    slug: 'btp',
    name: 'BTP',
    order: 2,
    tagline: 'Des équipes prêtes à agir sur chantier, face aux risques propres au terrain.',
    intro:
      'Coactivité, sites temporaires, éloignement des secours, risque électrique et incendie : sur un chantier, les premières minutes reposent sur les équipes présentes. Elles doivent être formées et entraînées.',
    challenges: [
      {
        title: 'Des secours parfois éloignés',
        text: 'Sur un chantier, les secours mettent du temps à arriver. Des sauveteurs secouristes formés et bien répartis font la différence.',
      },
      {
        title: 'Le risque électrique au quotidien',
        text: 'Non-électriciens comme opérateurs doivent connaître les limites de leur habilitation et les bons réflexes.',
      },
      {
        title: 'Incendie et évacuation sur site évolutif',
        text: 'Les cheminements changent avec l’avancement des travaux : les consignes et les équipiers doivent suivre.',
      },
      {
        title: 'Former sans arrêter le chantier',
        text: 'Sessions intra sur votre base vie, en petits groupes, planifiées avec vos conducteurs de travaux.',
      },
    ],
  },
] as const

/**
 * The 20 organisations shown on the current references page.
 * Sector tags are used only to select names on sector pages; they never claim a specific course was bought.
 * [À CONFIRMER CLIENT : droit d'affichage et rattachement sectoriel]
 */
export const REFERENCES: { name: string; sectors: ('luxe' | 'btp')[] }[] = [
  { name: 'Guerlain', sectors: ['luxe'] },
  { name: 'L’Oréal', sectors: ['luxe'] },
  { name: 'Centre des Monuments Nationaux', sectors: ['luxe'] },
  { name: 'Knauf Industries', sectors: ['btp'] },
  { name: 'Groupe Atlantic', sectors: ['btp'] },
  { name: 'Citallios', sectors: ['btp'] },
  { name: 'Eaton', sectors: ['btp'] },
  { name: 'BDO', sectors: [] },
  { name: 'Sodexo', sectors: [] },
  { name: 'Fédération Française de Football', sectors: [] },
  { name: 'LEO Pharma', sectors: [] },
  { name: 'Groupe Rougnon', sectors: [] },
  { name: 'Elsia', sectors: [] },
  { name: 'Planisware', sectors: [] },
  { name: 'Crédit Mutuel', sectors: [] },
  { name: 'Marcel Worldwide', sectors: [] },
  { name: 'Bricorama', sectors: [] },
  { name: 'Seris Security', sectors: [] },
  { name: 'U Enseigne', sectors: [] },
  { name: 'Safti', sectors: [] },
]

type Category = 'secours' | 'defibrillation' | 'incendie' | 'pedagogie'

const TBC = '[À CONFIRMER CLIENT : caractéristiques, conditionnement et prix].'

export const PRODUCTS: {
  slug: string
  name: string
  category: Category
  summary: string
  description: string
  priceHT?: number
  minQuantity?: number
}[] = [
  {
    slug: 'resqme',
    name: 'Resqme',
    category: 'secours',
    summary: 'Outil de sortie de véhicule : coupe-ceinture et brise-vitre, au format porte-clés.',
    description:
      'Outil compact permettant de couper une ceinture de sécurité et de briser une vitre latérale pour sortir d’un véhicule. Vendu par lot.',
    priceHT: 8.33,
    minQuantity: 100,
  },
  {
    slug: 'defibrillateur-defibtech-lifeline',
    name: 'Défibrillateur Defibtech Lifeline',
    category: 'defibrillation',
    summary: 'Défibrillateur automatisé externe pour équiper vos sites.',
    description: `Défibrillateur de la gamme Defibtech Lifeline. Installation, signalétique et maintenance : à préciser dans votre demande. ${TBC}`,
  },
  {
    slug: 'batterie-defibtech-lifeline',
    name: 'Batterie Defibtech Lifeline',
    category: 'defibrillation',
    summary: 'Batterie de remplacement pour défibrillateur Defibtech Lifeline.',
    description: `Batterie compatible avec les défibrillateurs Defibtech Lifeline. Indiquez le modèle de votre appareil. ${TBC}`,
  },
  {
    slug: 'trousse-de-secours',
    name: 'Trousse de secours',
    category: 'secours',
    summary: 'Trousse de premiers secours pour le poste de travail ou le véhicule.',
    description: `Trousse de premiers secours. ${TBC}`,
  },
  {
    slug: 'masque-rcp',
    name: 'Masque RCP',
    category: 'secours',
    summary: 'Masque de protection pour les insufflations.',
    description: `Masque de réanimation cardio-pulmonaire. ${TBC}`,
  },
  {
    slug: 'garrot-tourniquet',
    name: 'Garrot tourniquet',
    category: 'secours',
    summary: 'Garrot pour arrêter une hémorragie massive d’un membre.',
    description: `Garrot tourniquet. Son usage s’apprend : il est abordé dans nos formations de secourisme. ${TBC}`,
  },
  {
    slug: 'pansement-israelien',
    name: 'Pansement israélien',
    category: 'secours',
    summary: 'Pansement compressif d’urgence pour les plaies qui saignent abondamment.',
    description: `Pansement compressif d’urgence. ${TBC}`,
  },
  {
    slug: 'secu-box',
    name: 'Secu Box',
    category: 'secours',
    summary: '[À CONFIRMER CLIENT : description de la Secu Box].',
    description: '[À CONFIRMER CLIENT : contenu, usage et prix de la Secu Box].',
  },
  {
    slug: 'extincteur',
    name: 'Extincteur',
    category: 'incendie',
    summary: 'Extincteur pour équiper vos locaux.',
    description: `Extincteur. Précisez dans votre demande le type de locaux et les risques à couvrir. ${TBC}`,
  },
  {
    slug: 'gilet-evacuation',
    name: 'Gilet d’évacuation',
    category: 'incendie',
    summary: 'Gilet haute visibilité pour le responsable d’évacuation.',
    description: `Gilet d’identification pour les exercices et les évacuations réelles. ${TBC}`,
  },
  {
    slug: 'gilet-guide-file',
    name: 'Gilet guide-file',
    category: 'incendie',
    summary: 'Gilet d’identification du guide-file.',
    description: `Gilet d’identification du guide-file lors d’une évacuation. ${TBC}`,
  },
  {
    slug: 'gilet-serre-file',
    name: 'Gilet serre-file',
    category: 'incendie',
    summary: 'Gilet d’identification du serre-file.',
    description: `Gilet d’identification du serre-file lors d’une évacuation. ${TBC}`,
  },
  {
    slug: 'kit-maquillage',
    name: 'Kit maquillage',
    category: 'pedagogie',
    summary: 'Simulation de blessures pour des exercices réalistes.',
    description: `Kit de maquillage pour simuler des blessures lors d’exercices et de formations. ${TBC}`,
  },
  {
    slug: 'sprays-odeur',
    name: 'Sprays d’odeur',
    category: 'pedagogie',
    summary: 'Ajouter une dimension olfactive aux exercices de simulation.',
    description: `Sprays d’odeur pour renforcer le réalisme des exercices. ${TBC}`,
  },
]
