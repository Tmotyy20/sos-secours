import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { MarkedText } from '@/components/course/MarkedText'
import { Container, PageHero } from '@/components/ui/Layout'
import { LEGAL_LINKS, SITE } from '@/lib/site'

/**
 * Legal pages: complete structure. Facts come from the current site (CGV, règlement intérieur);
 * everything else is marked [À CONFIRMER CLIENT : …]. To be validated by the client or its counsel (CLAUDE.md §8).
 */
type Doc = { title: string; intro?: string; sections: [string, string[]][] }

const TBC = (what: string) => `[À CONFIRMER CLIENT : ${what}]`
const ADDRESS = `${SITE.address.street}, ${SITE.address.postcode} ${SITE.address.city}`

const DOCS: Record<string, Doc> = {
  'mentions-legales': {
    title: 'Mentions légales',
    sections: [
      ['Éditeur du site', [
        `SOS SECOURS, ${TBC('forme juridique')} au capital de ${TBC('montant')} €.`,
        `Siège social : ${ADDRESS}.`,
        `SIRET : ${TBC('numéro SIRET')} · RCS : ${TBC('ville et numéro')} · TVA intracommunautaire : ${TBC('numéro')}.`,
        `Téléphone : ${SITE.phone} · E-mail : ${SITE.email}.`,
        SITE.nda,
      ]],
      ['Directeur de la publication', [TBC('nom et qualité du directeur de la publication')]],
      ['Hébergeur', [`${TBC('raison sociale, adresse et téléphone de l’hébergeur')}. Hébergement dans l’Union européenne.`]],
      ['Propriété intellectuelle', ['L’ensemble des contenus de ce site (textes, éléments graphiques, logo) est protégé. Toute reproduction sans autorisation écrite est interdite. Les noms et logos des organisations citées appartiennent à leurs titulaires.']],
      ['Qualiopi', [`La certification qualité a été délivrée au titre de la catégorie d’actions suivante : ${TBC('catégorie d’actions certifiée')}.`]],
    ],
  },
  cgv: {
    title: 'Conditions générales de vente',
    intro: 'Reprise des CGV publiées sur le site actuel. Une version distincte est prévue pour la vente de matériel.',
    sections: [
      ['Objet', ['Les présentes conditions s’appliquent aux prestations de formation de SOS SECOURS.']],
      ['Inscription', [
        'Les inscriptions sont prises par téléphone, par courrier électronique ou sur ce site, et confirmées par écrit (bon de commande ou devis accepté).',
        'Une convention de formation est adressée au plus tard une semaine avant le début de la formation.',
        'Les formations sur mesure font l’objet d’un devis, avec une date de validité. Pour les formations dans les locaux du client, celui-ci fournit une salle adaptée et, si nécessaire, un espace extérieur.',
      ]],
      ['Prix et paiement', [
        'Les prix sont indiqués hors taxes, TVA à 20 % en sus, et valables pour l’année civile en cours.',
        'Formations en entreprise : prix de groupe, hors repas, transport et hébergement. Formations sur mesure : prix à la session, quel que soit le nombre de participants.',
        'Paiement par chèque ou virement à réception de facture.',
      ]],
      ['Annulation', [
        'Annulation à moins de 15 jours du début : indemnité de 50 % du montant de la formation. Annulation à moins de 3 jours ou absence : 100 %. Un crédit formation d’un montant équivalent, valable un mois, peut être proposé.',
        'Les sessions sont maintenues à partir de 6 inscrits. En deçà, SOS SECOURS peut annuler la session ou la maintenir sur une base de facturation de 6 participants.',
      ]],
      ['Retard de paiement', ['Pénalités égales à deux fois le taux de l’intérêt légal, indemnité forfaitaire de recouvrement de 40 euros.']],
      ['Responsabilité', ['La responsabilité de SOS SECOURS est limitée au prix payé. L’indisponibilité d’un formateur constatée moins de 48 heures avant la session constitue un empêchement majeur : la session est reprogrammée.']],
      ['Droit applicable', ['Droit français. Tribunal compétent : Versailles.']],
      ['Vente de matériel', [`${TBC('CGV matériel distinctes ; si vente à des particuliers : droit de rétractation et médiateur de la consommation')}.`]],
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    sections: [
      ['Responsable du traitement', [`SOS SECOURS, ${ADDRESS}. Contact : ${SITE.email}. ${TBC('nom du responsable ou du délégué à la protection des données')}`]],
      ['Données collectées et finalités', [
        'Demandes de devis et messages : identité, coordonnées professionnelles, entreprise, contenu de la demande. Finalité : répondre à votre demande.',
        'Inscriptions : entreprise, contact, participants, besoins d’adaptation. Finalité : organiser la formation et satisfaire aux obligations de l’organisme de formation.',
        'Évaluations : notes et commentaire. Finalité : mesure de la qualité ; seules des moyennes sont publiées.',
      ]],
      ['Base légale', ['Mesures précontractuelles et exécution du contrat ; obligations légales des organismes de formation ; intérêt légitime pour la mesure de la qualité.']],
      ['Durées de conservation', [`Demandes sans suite : 3 ans après le dernier contact. Dossiers de formation : ${TBC('durée retenue, au regard des obligations Qualiopi et comptables')}. Le site actuel indique 5 ans après le terme du contrat.`]],
      ['Destinataires', ['Les équipes de SOS SECOURS et ses sous-traitants techniques (hébergement, envoi d’e-mails), dans l’Union européenne.']],
      ['Vos droits', [`Accès, rectification, effacement, limitation, opposition, portabilité : écrivez à ${SITE.email}. Vous pouvez saisir la CNIL (www.cnil.fr).`]],
    ],
  },
  cookies: {
    title: 'Cookies',
    sections: [
      ['Ce que ce site utilise', [
        'Aucun cookie publicitaire ni de mesure d’audience.',
        'Stockage local du navigateur pour le panier de devis : il reste sur votre appareil et n’est jamais transmis tant que vous n’envoyez pas votre demande.',
        'Cookie de session pour l’espace d’administration, réservé à l’équipe SOS SECOURS.',
      ]],
      ['Contenus tiers', ['La carte de la page Contact (OpenStreetMap) ne se charge que si vous cliquez sur « Afficher la carte ».']],
      ['Évolution', [`Si une mesure d’audience est ajoutée, un bandeau permettra de refuser aussi simplement que d’accepter. ${TBC('outil de mesure d’audience éventuel')}`]],
    ],
  },
  'reglement-interieur': {
    title: 'Règlement intérieur',
    intro: 'Applicable aux stagiaires, résumé du règlement publié sur le site actuel. Le texte intégral est remis avec la convocation.',
    sections: [
      ['Hygiène et sécurité', ['Chaque stagiaire respecte les consignes d’hygiène et de sécurité, notamment les consignes d’incendie affichées dans le hall d’entrée du bâtiment.']],
      ['Discipline', ['Sont interdits l’introduction ou la consommation d’alcool et de drogues, ainsi que le tabac dans les locaux. Les horaires communiqués doivent être respectés.']],
      ['Sanctions et procédure', ['Tout manquement peut entraîner une sanction, après que le stagiaire a été informé des griefs retenus et a pu présenter ses explications.']],
      ['Texte intégral', [TBC('version intégrale à jour du règlement intérieur')]],
    ],
  },
  accessibilite: {
    title: 'Accessibilité',
    sections: [
      ['Handicap et formation', [`Nos formations sont ouvertes aux personnes en situation de handicap. Référent handicap : ${TBC('nom et coordonnées')}. Indiquez vos besoins lors de l’inscription.`]],
      ['Accessibilité numérique', [
        'Ce site vise la conformité au niveau AA des WCAG 2.1 : navigation au clavier, contrastes, textes alternatifs, formulaires étiquetés.',
        `État de conformité : ${TBC('audit à réaliser avant mise en ligne')}.`,
      ]],
      ['Signaler une difficulté', [`Écrivez-nous à ${SITE.email} ou appelez le ${SITE.phone} : nous vous apporterons l’information sous une autre forme.`]],
    ],
  },
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = DOCS[(await params).slug]
  return doc ? { title: doc.title } : {}
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params
  const doc = DOCS[slug]
  if (!doc) notFound()
  return (
    <>
      <PageHero eyebrow="Informations" title={doc.title} intro={doc.intro} />
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-12">
        <nav aria-label="Informations légales" className="lg:col-span-3">
          <ul className="space-y-2 text-sm lg:sticky lg:top-24">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={l.href.endsWith(slug) ? 'page' : undefined} className="text-ink-soft hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div data-fx-stagger className="max-w-3xl space-y-12 lg:col-span-9">
          {doc.sections.map(([title, paragraphs], i) => (
            <section key={title}>
              <h2 className="text-3xl"><span className="mr-3 text-accent">{i + 1}.</span>{title}</h2>
              <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
                {paragraphs.map((p) => <p key={p}><MarkedText text={p} /></p>)}
              </div>
            </section>
          ))}
          <p className="border-t border-line pt-6 text-xs text-ink-mute">Document à valider par SOS SECOURS ou son conseil avant mise en ligne.</p>
        </div>
      </Container>
    </>
  )
}
