/**
 * Demo catalogue, built from the themes listed on the current site (SST, ARI, habilitation électrique,
 * gestes de premiers secours, réalité virtuelle, incendie/évacuation, référentiels PSC1/GQS).
 * Durations follow the public national references where they exist. Prices are DEMO values.
 * Anything SOS SECOURS must confirm is marked [À CONFIRMER CLIENT : …].
 */

const CONTACTS =
  'Équipe pédagogique : 01 82 20 01 01 · contact@sos-secours.fr (du lundi au vendredi, 9 h – 18 h). Référent handicap : [À CONFIRMER CLIENT : nom et coordonnées du référent].'

const ACCESSIBILITY =
  'Formation ouverte aux personnes en situation de handicap. Indiquez vos besoins dès l’inscription : le référent handicap étudie avec vous les adaptations possibles (rythme, supports, mises en situation) ou vous oriente vers un partenaire spécialisé. [À CONFIRMER CLIENT : modalités précises d’adaptation].'

const FUNDING =
  'Prise en charge possible par votre OPCO ou dans le cadre du plan de développement des compétences, selon vos critères d’éligibilité : à vérifier auprès de votre financeur. Aucun financement n’est acquis d’avance. Formation non éligible au CPF : [À CONFIRMER CLIENT].'

const ACCESS_DELAY =
  'Inter-entreprises : inscription possible jusqu’à [À CONFIRMER CLIENT : délai] avant la session, dans la limite des places disponibles. Intra-entreprise : réponse sous 24 h ouvrées, session planifiée selon vos disponibilités. Convention de formation adressée au plus tard une semaine avant le début.'

const PRESENTIAL =
  'Présentiel. Inter-entreprises dans nos locaux de Trappes (78) ou intra-entreprise sur votre site (salle et espace adapté fournis par vos soins). Session maintenue à partir de 6 participants.'

const pricing = (inter: number | null) =>
  inter
    ? `Inter-entreprises : ${inter} € HT par participant (tarif de démonstration). Intra-entreprise : prix de groupe sur devis, hors repas, transport et hébergement. TVA 20 %.`
    : 'Sur devis, selon le nombre de participants et le lieu. Prix HT, TVA 20 %.'

export type SeedCourse = {
  slug: string
  title: string
  shortTitle: string
  order: number
  featured?: boolean
  theme: 'secourisme' | 'incendie' | 'electrique' | 'innovation'
  sectors: ('luxe' | 'btp')[]
  modalities: ('inter' | 'intra')[]
  summary: string
  audience: string
  program: string[]
  prerequisites: string
  objectives: string[]
  recognition: string
  duration: string
  durationHours: number
  teachingModes: string
  methods: string
  priceFrom: number | null
  assessment: string
  certifying: boolean
}

export const COURSES: SeedCourse[] = [
  {
    slug: 'sst-sauveteur-secouriste-du-travail',
    title: 'Sauveteur Secouriste du Travail (SST)',
    shortTitle: 'SST',
    order: 1,
    featured: true,
    theme: 'secourisme',
    sectors: ['luxe', 'btp'],
    modalities: ['inter', 'intra'],
    summary:
      'Intervenir efficacement face à une situation d’accident et devenir acteur de la prévention dans son entreprise.',
    audience: 'Tout salarié appelé à porter secours sur son lieu de travail : boutiques, ateliers, sièges, chantiers.',
    program: [
      'Situer le cadre juridique de son intervention',
      'Protéger, examiner, faire alerter ou alerter',
      'Secourir la victime de manière appropriée : saignement, étouffement, malaise, brûlure, arrêt cardiaque',
      'Utiliser un défibrillateur automatisé externe',
      'Contribuer à la prévention des risques professionnels dans l’entreprise',
    ],
    prerequisites: 'Aucun prérequis.',
    objectives: [
      'Intervenir face à une situation d’accident du travail',
      'Mettre en application ses compétences au service de la prévention',
      'Obtenir le certificat de Sauveteur Secouriste du Travail',
    ],
    recognition:
      'Certificat de Sauveteur Secouriste du Travail, valable 24 mois, délivré selon le référentiel national. [À CONFIRMER CLIENT : habilitation de l’organisme et justificatif en cours de validité].',
    duration: '2 jours (14 heures)',
    durationHours: 14,
    teachingModes: PRESENTIAL + ' De 4 à 10 participants.',
    methods:
      'Formateurs issus du monde de l’urgence. Apports courts, démonstrations, mises en situation sur mannequins adulte, enfant et nourrisson, défibrillateur de formation, cas concrets adaptés à votre environnement de travail.',
    priceFrom: 290,
    assessment:
      'Évaluation certificative continue selon le référentiel national (épreuves pratiques et entretien). Questionnaire de satisfaction en fin de session.',
    certifying: true,
  },
  {
    slug: 'mac-sst-maintien-et-actualisation',
    title: 'MAC SST : maintien et actualisation des compétences',
    shortTitle: 'MAC SST',
    order: 2,
    theme: 'secourisme',
    sectors: ['luxe', 'btp'],
    modalities: ['inter', 'intra'],
    summary: 'Maintenir son certificat SST et actualiser ses gestes tous les 24 mois.',
    audience: 'Titulaires du certificat SST arrivant à échéance.',
    program: [
      'Retour d’expérience sur les interventions et actions de prévention',
      'Actualisation des gestes de secours et des évolutions du référentiel',
      'Mises en situation d’accident simulées',
    ],
    prerequisites: 'Être titulaire du certificat SST (ou MAC SST) en cours de validité ou expiré depuis peu.',
    objectives: ['Maintenir ses compétences de sauveteur secouriste', 'Prolonger la validité de son certificat'],
    recognition:
      'Prolongation du certificat SST pour 24 mois. [À CONFIRMER CLIENT : habilitation de l’organisme et justificatif en cours de validité].',
    duration: '1 jour (7 heures)',
    durationHours: 7,
    teachingModes: PRESENTIAL + ' De 4 à 10 participants.',
    methods: 'Mises en situation, analyse de cas réels, entraînement sur mannequins et défibrillateur de formation.',
    priceFrom: 180,
    assessment: 'Évaluation certificative selon le référentiel national. Questionnaire de satisfaction.',
    certifying: true,
  },
  {
    slug: 'gestes-qui-sauvent',
    title: 'Gestes qui sauvent',
    shortTitle: 'Gestes qui sauvent',
    order: 3,
    theme: 'secourisme',
    sectors: ['luxe'],
    modalities: ['intra'],
    summary: 'Une sensibilisation courte pour savoir alerter, masser, défibriller et arrêter une hémorragie.',
    audience: 'Tout public : équipes de vente, d’accueil, collaborateurs de siège.',
    program: [
      'Alerter les secours',
      'Arrêter une hémorragie',
      'Pratiquer un massage cardiaque et utiliser un défibrillateur',
      'Position d’attente adaptée',
    ],
    prerequisites: 'Aucun prérequis.',
    objectives: ['Acquérir les gestes de première urgence en moins d’une demi-journée'],
    recognition: 'Attestation de sensibilisation. [À CONFIRMER CLIENT : référentiel suivi].',
    duration: '2 heures',
    durationHours: 2,
    teachingModes: 'Présentiel, intra-entreprise sur votre site. Jusqu’à 10 participants par session.',
    methods: 'Démonstrations et pratique de chaque geste par tous les participants.',
    priceFrom: null,
    assessment: 'Évaluation formative pendant la pratique. Questionnaire de satisfaction.',
    certifying: false,
  },
  {
    slug: 'psc1-prevention-et-secours-civiques',
    title: 'PSC1 : Prévention et Secours Civiques de niveau 1',
    shortTitle: 'PSC1',
    order: 4,
    theme: 'secourisme',
    sectors: ['luxe'],
    modalities: ['inter', 'intra'],
    summary: 'La formation citoyenne de référence aux premiers secours.',
    audience: 'Tout public à partir de 10 ans.',
    program: [
      'Protection et alerte',
      'Obstruction des voies aériennes, hémorragies, plaies, brûlures',
      'Malaise, perte de connaissance, arrêt cardiaque',
      'Traumatismes',
    ],
    prerequisites: 'Aucun prérequis.',
    objectives: ['Être capable d’exécuter les gestes de premiers secours destinés à protéger une victime'],
    recognition: 'Certificat de compétences PSC1. [À CONFIRMER CLIENT : affiliation et justificatif].',
    duration: '1 jour (7 heures)',
    durationHours: 7,
    teachingModes: PRESENTIAL + ' Jusqu’à 10 participants.',
    methods: 'Apprentissage par la pratique, mises en situation, matériel de simulation.',
    priceFrom: 90,
    assessment: 'Évaluation continue des gestes. Questionnaire de satisfaction.',
    certifying: true,
  },
  {
    slug: 'premiers-secours-en-realite-virtuelle',
    title: 'Premiers secours en réalité virtuelle',
    shortTitle: 'Réalité virtuelle',
    order: 5,
    featured: true,
    theme: 'innovation',
    sectors: ['luxe', 'btp'],
    modalities: ['intra'],
    summary:
      'Des mises en situation immersives, réalistes et sans risque, pour ancrer les bons réflexes face à l’urgence.',
    audience: 'Équipes déjà sensibilisées ou formées, managers, équipes de site.',
    program: [
      'Prise en main du casque et de l’environnement',
      'Scénarios immersifs : malaise, arrêt cardiaque, incendie',
      'Débriefing collectif de chaque scénario',
    ],
    prerequisites: 'Aucun prérequis. Déconseillé en cas de troubles de l’équilibre ou d’épilepsie.',
    objectives: ['Vivre une situation d’urgence réaliste', 'Analyser ses réactions et ancrer les bons réflexes'],
    recognition: 'Attestation de formation.',
    duration: 'Demi-journée (3 heures)',
    durationHours: 3,
    teachingModes: 'Présentiel, intra-entreprise sur votre site. Jusqu’à 8 participants. [À CONFIRMER CLIENT : nombre de casques].',
    methods: 'Casques de réalité virtuelle, scénarios immersifs, débriefing animé par un formateur issu du monde de l’urgence.',
    priceFrom: null,
    assessment: 'Analyse des choix effectués dans chaque scénario. Questionnaire de satisfaction.',
    certifying: false,
  },
  {
    slug: 'habilitation-electrique-b0-h0-h0v',
    title: 'Habilitation électrique B0 · H0 · H0V (non-électricien)',
    shortTitle: 'Habilitation B0',
    order: 6,
    featured: true,
    theme: 'electrique',
    sectors: ['btp'],
    modalities: ['inter', 'intra'],
    summary:
      'Travailler en sécurité à proximité d’installations électriques, sans réaliser d’opération électrique.',
    audience: 'Personnel non électricien amené à travailler dans des locaux ou à proximité d’installations électriques.',
    program: [
      'Notions élémentaires d’électricité et effets du courant sur le corps humain',
      'Zones d’environnement électrique et limites',
      'Rôle des différents acteurs et prescriptions de sécurité',
      'Conduite à tenir en cas d’accident ou d’incendie d’origine électrique',
    ],
    prerequisites: 'Comprendre les consignes de sécurité.',
    objectives: [
      'Connaître les dangers de l’électricité',
      'Appliquer les consignes de sécurité liées à son titre d’habilitation',
    ],
    recognition:
      'Avis après formation permettant à l’employeur de délivrer le titre d’habilitation (norme NF C 18-510). Recyclage recommandé tous les 3 ans.',
    duration: '1 jour (7 heures)',
    durationHours: 7,
    teachingModes: PRESENTIAL + ' Jusqu’à 10 participants.',
    methods: 'Apports illustrés, études de cas, exercices pratiques.',
    priceFrom: 210,
    assessment: 'Évaluation théorique et pratique en fin de formation. Questionnaire de satisfaction.',
    certifying: true,
  },
  {
    slug: 'habilitation-electrique-bs-be-manoeuvre',
    title: 'Habilitation électrique BS · BE Manœuvre',
    shortTitle: 'Habilitation BS · BE',
    order: 7,
    theme: 'electrique',
    sectors: ['btp'],
    modalities: ['inter', 'intra'],
    summary: 'Réaliser des interventions élémentaires et des manœuvres en sécurité.',
    audience: 'Personnel non électricien réalisant des remplacements, raccordements ou manœuvres simples.',
    program: [
      'Contenu du module B0',
      'Interventions élémentaires : remplacement de fusibles, lampes, prises',
      'Manœuvres d’exploitation et matériel de protection',
      'Mises en situation pratiques',
    ],
    prerequisites: 'Savoir réaliser les opérations simples visées.',
    objectives: ['Réaliser des interventions élémentaires et des manœuvres en respectant les règles de sécurité'],
    recognition:
      'Avis après formation permettant à l’employeur de délivrer le titre d’habilitation (norme NF C 18-510).',
    duration: '2 jours (14 heures)',
    durationHours: 14,
    teachingModes: PRESENTIAL + ' Jusqu’à 8 participants.',
    methods: 'Apports théoriques, travaux pratiques sur maquette, études de cas.',
    priceFrom: 390,
    assessment: 'Évaluation théorique et pratique. Questionnaire de satisfaction.',
    certifying: true,
  },
  {
    slug: 'ari-appareil-respiratoire-isolant',
    title: 'ARI : port de l’appareil respiratoire isolant',
    shortTitle: 'ARI',
    order: 8,
    theme: 'incendie',
    sectors: ['btp'],
    modalities: ['intra'],
    summary: 'Utiliser un appareil respiratoire isolant en sécurité lors d’une intervention en atmosphère dangereuse.',
    audience: 'Équipes d’intervention, agents de sécurité, personnels de sites exposés.',
    program: [
      'Risques liés aux atmosphères toxiques ou appauvries en oxygène',
      'Constitution et vérification de l’appareil',
      'Équipement, gestion de l’autonomie, binôme',
      'Exercices d’intervention en environnement enfumé',
    ],
    prerequisites: 'Aptitude médicale au port de l’ARI. [À CONFIRMER CLIENT : justificatif demandé].',
    objectives: ['S’équiper et intervenir sous ARI dans le respect des règles de sécurité'],
    recognition: 'Attestation de formation.',
    duration: '1 jour (7 heures)',
    durationHours: 7,
    teachingModes: 'Présentiel, intra-entreprise sur votre site. Jusqu’à 8 participants.',
    methods: 'Démonstrations, manipulation d’appareils, exercices en ambiance enfumée.',
    priceFrom: null,
    assessment: 'Évaluation pratique en situation. Questionnaire de satisfaction.',
    certifying: false,
  },
  {
    slug: 'equipier-de-premiere-intervention',
    title: 'Équipier de première intervention incendie',
    shortTitle: 'Première intervention',
    order: 9,
    theme: 'incendie',
    sectors: ['luxe', 'btp'],
    modalities: ['inter', 'intra'],
    summary: 'Donner l’alerte et attaquer un début d’incendie avec le bon extincteur.',
    audience: 'Tout salarié désigné pour intervenir sur un départ de feu.',
    program: [
      'Le triangle du feu et les classes de feu',
      'Choisir et utiliser l’extincteur adapté',
      'Donner l’alerte et appliquer les consignes du site',
      'Manipulation sur feu réel ou générateur de flammes',
    ],
    prerequisites: 'Aucun prérequis.',
    objectives: ['Réagir face à un début d’incendie', 'Utiliser un extincteur en sécurité'],
    recognition: 'Attestation de formation.',
    duration: 'Demi-journée (3 heures)',
    durationHours: 3,
    teachingModes: PRESENTIAL + ' Jusqu’à 12 participants.',
    methods: 'Apports courts, manipulation d’extincteurs, exercices pratiques.',
    priceFrom: 120,
    assessment: 'Évaluation pratique pendant les manipulations. Questionnaire de satisfaction.',
    certifying: false,
  },
  {
    slug: 'evacuation-guide-file-serre-file',
    title: 'Évacuation : guide-file et serre-file',
    shortTitle: 'Évacuation',
    order: 10,
    theme: 'incendie',
    sectors: ['luxe', 'btp'],
    modalities: ['intra'],
    summary: 'Organiser une évacuation rapide et sûre, y compris en présence de public.',
    audience: 'Guides-file, serre-files et responsables d’évacuation, notamment dans les lieux recevant du public.',
    program: [
      'Rôle du guide-file et du serre-file',
      'Cheminements, points de rassemblement et personnes à besoins spécifiques',
      'Évacuation en présence de clientèle',
      'Visite commentée et exercice sur votre site',
    ],
    prerequisites: 'Aucun prérequis.',
    objectives: ['Conduire l’évacuation d’une zone en sécurité', 'Rendre compte au responsable'],
    recognition: 'Attestation de formation.',
    duration: 'Demi-journée (3 heures)',
    durationHours: 3,
    teachingModes: 'Présentiel, intra-entreprise sur votre site. Jusqu’à 12 participants.',
    methods: 'Apports, visite du site, exercice d’évacuation commenté.',
    priceFrom: null,
    assessment: 'Évaluation pratique lors de l’exercice. Questionnaire de satisfaction.',
    certifying: false,
  },
]

export const QUALIOPI_COMMON = { CONTACTS, ACCESSIBILITY, FUNDING, ACCESS_DELAY, pricing }
