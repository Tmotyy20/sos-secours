import Link from 'next/link'

import { LEGAL_LINKS, NAV, SITE } from '@/lib/site'

import { Logo } from './Logo'
import { Container } from './ui/Layout'

export function Footer() {
  return (
    <footer className="bg-ink text-ivory/80">
      <Container className="py-16 sm:py-20">
        <div data-fx-stagger className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              Organisme de formation à la sécurité : secourisme, incendie, risque électrique. Pour les équipes du luxe, du BTP et de toutes les organisations exigeantes.
            </p>
            <p className="mt-6 text-xs leading-relaxed text-ivory/60">
              Certification Qualiopi au titre de la catégorie : <span className="text-ivory/80">[À CONFIRMER CLIENT : catégorie d’actions certifiée]</span>.
              <br />
              {SITE.nda}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/50!">Le site</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-ivory" href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li><Link className="hover:text-ivory" href="/devis">Demander un devis</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow text-ivory/50!">Nous joindre</p>
            <address className="mt-5 space-y-2.5 text-sm not-italic">
              <p>{SITE.address.street}<br />{SITE.address.postcode} {SITE.address.city}</p>
              <p><a className="hover:text-ivory" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></p>
              <p><a className="hover:text-ivory" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p className="text-ivory/60">{SITE.hours}</p>
            </address>
          </div>
        </div>
        <div className="fx-reveal mt-16 flex flex-col gap-6 border-t border-ivory/15 pt-8 text-xs text-ivory/55 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}><Link className="hover:text-ivory" href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} SOS SECOURS · Prototype non public</p>
        </div>
      </Container>
    </footer>
  )
}
