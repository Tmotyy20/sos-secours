import Link from 'next/link'

import { LEGAL_LINKS, NAV, SITE } from '@/lib/site'

import { Container, FEATURED, Letters, NumberTag } from './warm/ui'

/** Site footer (design.md): terracotta block, three numbered columns, giant wordmark rising in a wave. */
export function Footer() {
  return (
    <footer className="fx-layer overflow-hidden bg-(--w-accent) pt-16 text-(--w-linen)">
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div data-fx-stagger className="contents">
          <div>
            <NumberTag n={1} label="Menu" />
            <ul className="mt-5 space-y-1.5 text-lg">
              {NAV.map((n) => <li key={n.href}><Link href={n.href} className="hover:opacity-70">{n.label}</Link></li>)}
              <li><Link href="/devis" className="hover:opacity-70">Demander un devis</Link></li>
            </ul>
          </div>
          <div>
            <NumberTag n={2} label="Formations" />
            <ul className="mt-5 space-y-1.5 text-lg">
              {FEATURED.map((s) => <li key={s.short}><Link href={s.href} className="hover:opacity-70">{s.short}</Link></li>)}
              <li><Link href="/formations" className="hover:opacity-70">Tout le catalogue</Link></li>
            </ul>
          </div>
          <div>
            <NumberTag n={3} label="Contact" />
            <p className="mt-5 text-lg"><a href={`mailto:${SITE.email}`} className="hover:opacity-70">{SITE.email}</a></p>
            <p className="text-lg"><a href={`tel:${SITE.phoneHref}`} className="hover:opacity-70">{SITE.phone}</a></p>
            <p className="mt-3 text-sm opacity-85">{SITE.address.street}<br />{SITE.address.postcode} {SITE.address.city}</p>
            <p className="mt-1 text-sm opacity-85">{SITE.hours}</p>
          </div>
          <div>
            <NumberTag n={4} label="Qualité" />
            <p className="mt-5 text-sm leading-relaxed opacity-85">
              Certification Qualiopi au titre de la catégorie : [À CONFIRMER CLIENT : catégorie d’actions certifiée].
            </p>
            <p className="mt-3 text-sm leading-relaxed opacity-85">{SITE.nda}</p>
          </div>
        </div>
      </Container>
      <p aria-hidden data-fx="bottom" className="mt-12 -mb-[0.06em] text-center font-serif text-[min(14.5vw,19rem)] leading-[0.9] tracking-[-0.03em] whitespace-nowrap select-none [font-variation-settings:'SOFT'_100,'WONK'_1]">
        <Letters text="SOS Secours" className="fx-wave" />
      </p>
      <div className="relative bg-(--w-accent)">
        <Container className="flex flex-col gap-3 border-t border-(--w-linen)/20 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="opacity-80">© {new Date().getFullYear()} SOS SECOURS · Prototype non public</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL_LINKS.map((l) => <li key={l.href}><Link href={l.href} className="opacity-80 hover:opacity-100">{l.label}</Link></li>)}
          </ul>
        </Container>
      </div>
    </footer>
  )
}
