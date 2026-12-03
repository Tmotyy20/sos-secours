'use client'

import Link from 'next/link'
import { useState } from 'react'

import { useCart } from '../cart/CartProvider'
import { Button } from '../ui/Button'
import { CheckIcon } from '../ui/Icons'

export function AddToCart({ product }: { product: { id: number; slug: string; name: string; minQuantity: number } }) {
  const { add } = useCart()
  const [quantity, setQuantity] = useState(product.minQuantity)
  const [added, setAdded] = useState(false)
  return (
    <div className="space-y-4">
      <div className="flex items-end gap-3">
        <div className="w-32">
          <label htmlFor="qty" className="field-label">Quantité</label>
          <input
            id="qty"
            type="number"
            inputMode="numeric"
            min={product.minQuantity}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
            onBlur={() => setQuantity((q) => Math.max(product.minQuantity, q))}
            className="field"
          />
        </div>
        <Button
          type="button"
          className="flex-1"
          onClick={() => {
            add({ productId: product.id, slug: product.slug, name: product.name, quantity: Math.max(product.minQuantity, quantity), minQuantity: product.minQuantity })
            setAdded(true)
          }}
        >
          Ajouter au panier de devis
        </Button>
      </div>
      {product.minQuantity > 1 && <p className="text-xs text-ink-soft">Quantité minimale : {product.minQuantity} pièces.</p>}
      {added && (
        <p role="status" className="flex items-center gap-2 text-sm text-success">
          <CheckIcon /> Ajouté au panier. <Link href="/boutique/panier" className="link-underline text-ink">Voir le panier de devis</Link>
        </p>
      )}
    </div>
  )
}
