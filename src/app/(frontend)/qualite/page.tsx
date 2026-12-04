import type { Metadata } from 'next'
import Link from 'next/link'

import { Container, DemoTag, PageHero, Section, SectionHeading } from '@/components/ui/Layout'
import { formatDate, formatPercent, formatScore } from '@/lib/format'
import { getPayloadClient } from '@/lib/payload'
import { getCourses } from '@/lib/queries'
import { getOutcomeIndicators, getRatingsByCourse, RATING_THRESHOLD } from '@/lib/ratings'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Qualité', description: 'Indicateurs de résultats, méthode de calcul, certification Qualiopi et accessibilité.' }

export default async function QualityPage() {
  const payload = await getPayloadClient()
  const [ratings, outcomes, courses] = await Promise.all([getRatingsByCourse(payload), getOutcomeIndicators(payload), getCourses()])
  const g = ratings.global
  const period = `du ${formatDate(g.period.from)} au ${formatDate(g.period.to)}`

  const indicators = [
    { label: 'Satisfaction moyenne', value: g.average != null ? `${formatScore(g.average)} / 5` : '—', base: `${g.responses} questionnaires complétés`, method: 'Moyenne des notes de 1 à 5 données aux trois critères (équipe et formateur, contenu pédagogique, moyens et matériel), sur l’ensemble des questionnaires complétés.' },
    { label: 'Taux de réponse', value: g.responseRate != null ? formatPercent(g.responseRate) : '—', base: `${g.responses} réponses / ${g.invitations} participants interrogés`, method: 'Questionnaires complétés divisés par questionnaires envoyés. Chaque participant reçoit un lien personnel, utilisable une seule fois, à la fin de sa session.' },
    { label: 'Taux de réussite', value: outcomes.successRate != null ? formatPercent(outcomes.successRate) : '—', base: `${outcomes.assessed} participants évalués (formations certifiantes)`, method: 'Participants reçus à l’évaluation certificative divisés par participants évalués, sur les formations certifiantes.' },
    { label: 'Taux d’accomplissement', value: outcomes.completionRate != null ? formatPercent(outcomes.completionRate) : '—', base: `${outcomes.attendees} participants présents, ${outcomes.sessions} sessions`, method: 'Participants ayant suivi l’intégralité de la formation divisés par participants présents au démarrage.' },
  ]

  return (
    <>
      <PageHero eyebrow="Qualité" title="Une qualité mesurée, publiée avec sa méthode" intro="Nos indicateurs sont calculés automatiquement à partir des questionnaires de fin de session et des résultats saisis à la clôture de chaque session. Aucune note n’est saisie à la main." />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Indicateurs de résultats" title="Sur les 12 derniers mois" intro={`Période : ${period}.`} />
          <DemoTag />
        </div>
        <dl data-fx-stagger className="mt-12 divide-y divide-line border-y border-line">
          {indicators.map((i) => (
            <div key={i.label} className="grid gap-4 py-8 md:grid-cols-12">
              <dt className="md:col-span-4">
                <span className="block font-mono tracking-[-0.04em] text-5xl leading-none">{i.value}</span>
                <span className="mt-3 block font-medium">{i.label}</span>
              </dt>
              <dd className="text-sm leading-relaxed text-ink-soft md:col-span-8">
                <p><span className="font-medium text-ink">Base :</span> {i.base}.</p>
                <p className="mt-2"><span className="font-medium text-ink">Méthode :</span> {i.method}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="methode" className="scroll-mt-20 bg-ivory-deep">
        <SectionHeading eyebrow="Méthode" title="Comment sont calculées les notes" />
        <ol data-fx-stagger className="mt-10 grid gap-8 text-sm leading-relaxed text-ink-soft md:grid-cols-2">
          <li><span className="font-medium text-ink">1. Un lien par participant.</span> À la clôture d’une session, chaque participant reçoit par e-mail un lien d’évaluation personnel, utilisable une seule fois.</li>
          <li><span className="font-medium text-ink">2. Trois critères notés de 1 à 5.</span> L’équipe et le formateur, le contenu pédagogique, les moyens et le matériel ; un commentaire libre est possible.</li>
          <li><span className="font-medium text-ink">3. Calcul automatique.</span> La note d’une formation est la moyenne des trois critères sur tous les questionnaires complétés des 12 derniers mois.</li>
          <li><span className="font-medium text-ink">4. Seuil de publication.</span> La note n’est affichée qu’à partir de {RATING_THRESHOLD} réponses ; le nombre de réponses, le taux de réponse et la période sont toujours indiqués.</li>
        </ol>
        <div className="fx-reveal mt-12 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="pb-4 text-left"><span className="eyebrow">Détail par formation</span></caption>
            <thead>
              <tr className="border-b border-ink">
                <th className="py-3 pr-4 font-medium">Formation</th>
                <th className="py-3 pr-4 font-medium">Note</th>
                <th className="py-3 pr-4 font-medium">Réponses</th>
                <th className="py-3 font-medium">Taux de réponse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.map((c) => {
                const s = ratings.byCourse.get(c.id)
                return (
                  <tr key={c.id}>
                    <td className="py-3 pr-4"><Link href={`/formations/${c.slug}`} className="link-underline">{c.title}</Link></td>
                    <td className="py-3 pr-4">{s?.publishable && s.average != null ? `${formatScore(s.average)} / 5` : <span className="text-ink-mute">Moins de {RATING_THRESHOLD} réponses</span>}</td>
                    <td className="py-3 pr-4">{s?.responses ?? 0}</td>
                    <td className="py-3">{s?.responseRate != null ? formatPercent(s.responseRate) : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <div data-fx-stagger className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Certification" title="Qualiopi" />
            <p className="mt-6 leading-relaxed text-ink-soft">
              SOS SECOURS est certifié Qualiopi au titre de la catégorie : <span className="text-accent">[À CONFIRMER CLIENT : catégorie d’actions certifiée, organisme certificateur et date de validité]</span>. Le certificat est disponible sur demande.
            </p>
            <p className="mt-4 text-sm text-ink-soft">{SITE.nda}</p>
          </div>
          <div id="accessibilite" className="scroll-mt-20">
            <SectionHeading eyebrow="Accessibilité" title="Handicap et adaptations" />
            <p className="mt-6 leading-relaxed text-ink-soft">
              Nos formations sont ouvertes aux personnes en situation de handicap. Signalez vos besoins dès l’inscription ou par téléphone : notre référent handicap étudie avec vous les adaptations possibles (rythme, supports, mises en situation, accessibilité des locaux) ou vous oriente vers un partenaire spécialisé.
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              Référent handicap : <span className="text-accent">[À CONFIRMER CLIENT : nom et coordonnées]</span> · {SITE.phone} · {SITE.email}
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
