import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PRODUCT_CATEGORIES } from '@/collections/Products'
import { MarkedText } from '@/components/course/MarkedText'
import { AddToCart } from '@/components/shop/AddToCart'
import { Price } from '@/components/shop/Price'
import { Container, PhotoSlot } from '@/components/ui/Layout'
import { labelOf } from '@/lib/options'
import { getPayloadClient } from '@/lib/payload'

type Props = { params: Promise<{ slug: string }> }

async function getProduct(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1 })
  return docs[0] ?? null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug)
  return p ? { title: p.name } : {}
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug)
  if (!product) notFound()
  return (
    <Container className="pt-28 pb-20 sm:pt-32 sm:pb-28">
      <nav aria-label="Fil d’Ariane" className="text-xs text-ink-soft">
        <Link href="/boutique" className="hover:text-ink">Boutique</Link> / {labelOf([...PRODUCT_CATEGORIES], product.category)}
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <PhotoSlot label={product.name} className="aspect-square" />
        <div className="lg:py-6">
          <p className="eyebrow">{labelOf([...PRODUCT_CATEGORIES], product.category)}</p>
          <h1 className="mt-4 text-title">{product.name}</h1>
          {product.reference && <p className="mt-2 text-sm text-ink-mute">Réf. {product.reference}</p>}
          <p className="mt-6 text-lg text-ink-soft"><MarkedText text={product.summary} /></p>
          <div className="mt-8 border-y border-line py-6"><Price product={product} size="lg" /></div>
          <div className="mt-8">
            <AddToCart product={{ id: product.id, slug: product.slug, name: product.name, minQuantity: product.minQuantity ?? 1 }} />
          </div>
          <div className="mt-12">
            <h2 className="text-2xl">Description</h2>
            <p className="mt-3 leading-relaxed text-ink-soft"><MarkedText text={product.description} /></p>
          </div>
          <p className="mt-8 text-xs text-ink-mute">Pas de paiement en ligne : votre panier devient une demande de devis, traitée sous 24 h ouvrées. Stocks non affichés.</p>
        </div>
      </div>
    </Container>
  )
}
