import type { Metadata } from 'next'

import { CartQuote } from '@/components/shop/CartQuote'
import { Container, PageHero } from '@/components/ui/Layout'

export const metadata: Metadata = { title: 'Panier de devis' }

export default function CartPage() {
  return (
    <>
      <PageHero eyebrow="Boutique" title="Panier de devis" intro="Vérifiez les quantités et laissez vos coordonnées : vous recevez un devis détaillé sous 24 h ouvrées." />
      <Container className="py-14 sm:py-20"><CartQuote /></Container>
    </>
  )
}
