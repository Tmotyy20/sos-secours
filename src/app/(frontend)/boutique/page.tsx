import type { Metadata } from 'next'
import Link from 'next/link'

import { PRODUCT_CATEGORIES } from '@/collections/Products'
import { Price } from '@/components/shop/Price'
import { Container, PageHero, PhotoSlot } from '@/components/ui/Layout'
import { getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Boutique', description: 'Matériel de secours, défibrillation, incendie et pédagogie. Demande de devis en ligne.' }

export default async function ShopPage() {
  const payload = await getPayloadClient()
  const { docs: products } = await payload.find({ collection: 'products', sort: 'order', pagination: false })
  return (
    <>
      <PageHero eyebrow="Boutique" title="Le matériel de vos secours" intro="Défibrillateurs, trousses, équipements d’évacuation et matériel pédagogique. Composez votre panier : nous vous adressons un devis, sans paiement en ligne." />
      <Container className="space-y-16 py-14 sm:py-20">
        {PRODUCT_CATEGORIES.map((cat) => {
          const list = products.filter((p) => p.category === cat.value)
          if (!list.length) return null
          return (
            <section key={cat.value} aria-labelledby={`cat-${cat.value}`}>
              <h2 id={`cat-${cat.value}`} className="fx-reveal border-b border-ink pb-4 text-3xl">{cat.label}</h2>
              <ul data-fx-stagger className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4">
                {list.map((p) => (
                  <li key={p.id}>
                    <article className="fx-hover group relative flex h-full flex-col rounded-[6px] bg-ivory-deep hover:border-ink">
                      <PhotoSlot label={p.name} className="aspect-square" />
                      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                        <h3 className="text-xl leading-tight sm:text-2xl"><Link href={`/boutique/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></h3>
                        <p className="mt-2 line-clamp-2 text-sm text-ink-soft max-sm:hidden">{p.summary.replace(/\[À CONFIRMER CLIENT[^\]]*\]/, 'Description à venir.')}</p>
                        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pt-3 text-sm sm:pt-5 sm:text-base">
                          <Price product={p} />
                          {p.minQuantity && p.minQuantity > 1 ? <span className="text-xs text-ink-mute">Min. {p.minQuantity}</span> : null}
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </Container>
    </>
  )
}
