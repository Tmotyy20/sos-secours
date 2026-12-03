import type { Metadata } from 'next'

import { ButtonLink } from '@/components/ui/Button'
import { Container, PageHero } from '@/components/ui/Layout'
import { getReferences } from '@/lib/queries'

export const metadata: Metadata = { title: 'Références' }

export default async function ReferencesPage() {
  const references = await getReferences()
  return (
    <>
      <PageHero
        eyebrow="Références"
        title="Ils nous ont confié la formation de leurs équipes"
        intro="Grands groupes, maisons, institutions et entreprises de toutes tailles accompagnés par SOS SECOURS."
      />
      <Container className="py-14 sm:py-20">
        <ul className="fx-reveal grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-4" data-testid="references-list">
          {references.map((r) => (
            <li key={r.id} className="flex min-h-32 items-center justify-center bg-ivory px-5 py-8 text-center font-serif text-2xl leading-tight">{r.name}</li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-ink-mute">
          {references.length} organisations reprises de la page Références actuelle. Logos et études de cas à intégrer uniquement après accord écrit de chaque organisation.{' '}
          <span className="text-accent">[À CONFIRMER CLIENT : droit d’affichage]</span>
        </p>
        <div className="fx-reveal mt-16 flex flex-col items-start gap-6 border-t border-ink pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-serif text-3xl">Rejoignez-les : parlons de vos équipes.</p>
          <ButtonLink href="/devis" arrow>Demander un devis</ButtonLink>
        </div>
      </Container>
    </>
  )
}
