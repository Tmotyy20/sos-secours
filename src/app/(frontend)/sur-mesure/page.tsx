import type { Metadata } from 'next'

import { QuoteForm } from '@/components/forms/QuoteForm'
import { Container, PageHero, Section, SectionHeading } from '@/components/ui/Layout'
import { PACK_COMPONENTS } from '@/lib/options'

export const metadata: Metadata = {
  title: 'Formation sur mesure',
  description: 'Conception de formations sur mesure et Pack sur mesure : référentiels, postes de secours, journée sécurité, création pédagogique, accompagnement, vérification des hydrants.',
}

const STEPS = [
  { title: 'Écoute', text: 'Un échange pour comprendre votre organisation, vos sites, vos publics et vos obligations.' },
  { title: 'Diagnostic', text: 'Analyse des risques et des compétences à couvrir, en lien avec vos référents sécurité.' },
  { title: 'Conception', text: 'Programme, durée, supports et mises en situation construits pour votre environnement.' },
  { title: 'Déploiement', text: 'Sessions sur vos sites, au rythme de vos équipes, par des formateurs issus du monde de l’urgence.' },
  { title: 'Mesure', text: 'Satisfaction, réussite et retours des participants, partagés avec vous après chaque session.' },
]

/* Descriptions are kept factual: the current site gives only the titles (and, for référentiels, the list). */
const PACK_TEXT: Record<string, string> = {
  referentiels: 'Formations construites sur les référentiels de secourisme : SST, PSC1, Gestes qui sauvent, PSE, DPS.',
  'postes-de-secours': 'Dispositif de secours pour vos événements et vos sites. [À CONFIRMER CLIENT : périmètre et cadre d’intervention].',
  'journee-securite': 'Une journée d’ateliers pour sensibiliser vos équipes à la sécurité. [À CONFIRMER CLIENT : format type].',
  'creation-pedagogique': 'Conception de contenus et de supports de formation propres à votre entreprise. [À CONFIRMER CLIENT : livrables].',
  accompagnement: 'Accompagnement de votre politique de formation sécurité dans la durée. [À CONFIRMER CLIENT : modalités].',
  hydrants: 'Vérification des hydrants de vos sites. [À CONFIRMER CLIENT : prestations et cadre réglementaire].',
}

const Marked = ({ text }: { text: string }) => {
  const [main, tbc] = text.split(' [À CONFIRMER')
  return <>{main}{tbc && <span className="text-[#ffb48a]"> [À CONFIRMER{tbc}</span>}</>
}

export default function CustomPage() {
  return (
    <>
      <PageHero
        eyebrow="Sur mesure"
        title="Une formation conçue pour votre maison"
        intro="Quand le catalogue ne suffit pas, nous concevons avec vous un dispositif complet : contenus, formats, lieux et calendrier."
      />
      <Section>
        <SectionHeading eyebrow="Notre démarche" title="Cinq étapes, un interlocuteur" />
        <ol className="fx-reveal mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bg-ivory p-6 lg:p-7">
              <span className="font-mono tracking-[-0.04em] text-3xl text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="bg-ink text-ivory">
        <div className="fx-reveal max-w-3xl">
          <p className="eyebrow mb-5 text-ivory/60!">Pack sur mesure</p>
          <h2 className="text-title">Six expertises à combiner</h2>
          <p className="mt-6 text-lg text-ivory/75">Choisissez les éléments utiles à votre organisation : nous les assemblons en un seul dispositif, avec un seul interlocuteur.</p>
        </div>
        <ul className="fx-reveal mt-12 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
          {PACK_COMPONENTS.map((p, i) => (
            <li key={p.value} className="bg-ink p-7">
              <span className="text-xs tracking-[0.2em] text-ivory/50">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-2xl">{p.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/70"><Marked text={PACK_TEXT[p.value]} /></p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="besoin">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Votre besoin" title="Décrivez-nous votre projet" intro="Nous vous recontactons sous 24 h ouvrées pour un premier échange." />
          </div>
          <div className="fx-reveal lg:col-span-8">
            <QuoteForm type="sur-mesure" />
          </div>
        </div>
      </Section>
    </>
  )
}
