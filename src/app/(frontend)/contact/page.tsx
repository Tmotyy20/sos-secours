import type { Metadata } from 'next'

import { ContactForm } from '@/components/forms/ContactForm'
import { MapOnConsent } from '@/components/MapOnConsent'
import { Container, PageHero } from '@/components/ui/Layout'
import { SITE } from '@/lib/site'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons de vos équipes" intro="Une question, une demande d’information : nous vous répondons sous 24 h ouvrées." />
      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-7">
          <ContactForm />
          <div className="lg:hidden"><MapOnConsent /></div>
        </div>
        <aside className="space-y-8 max-lg:order-first lg:col-span-5">
          <address data-fx-stagger className="space-y-6 not-italic">
            <div className="border-t border-ink pt-5">
              <p className="eyebrow">Adresse</p>
              <p className="mt-2 tracking-[-0.03em] text-2xl leading-snug">{SITE.address.street}<br />{SITE.address.postcode} {SITE.address.city}</p>
            </div>
            <div className="grid gap-6 border-t border-line pt-5 sm:grid-cols-2">
              <div><p className="eyebrow">Téléphone</p><p className="mt-2"><a href={`tel:${SITE.phoneHref}`} className="link-underline">{SITE.phone}</a></p></div>
              <div><p className="eyebrow">E-mail</p><p className="mt-2"><a href={`mailto:${SITE.email}`} className="link-underline">{SITE.email}</a></p></div>
            </div>
            <div className="border-t border-line pt-5"><p className="eyebrow">Horaires</p><p className="mt-2">{SITE.hours}</p></div>
          </address>
          <div className="max-lg:hidden"><MapOnConsent /></div>
        </aside>
      </Container>
    </>
  )
}
