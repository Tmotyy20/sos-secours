import type { Product } from '@/payload-types'
import { formatPrice } from '@/lib/format'

/** Price only when confirmed by SOS SECOURS; otherwise « Sur devis » (brief §8). */
export function Price({ product, size = 'sm' }: { product: Product; size?: 'sm' | 'lg' }) {
  if (product.priceHT == null) return <span className={size === 'lg' ? 'font-mono tracking-[-0.04em] text-3xl' : 'text-sm'}>Sur devis</span>
  return (
    <span className={size === 'lg' ? 'flex flex-wrap items-baseline gap-x-3' : 'text-sm'}>
      <span className={size === 'lg' ? 'font-mono tracking-[-0.04em] text-4xl' : 'font-medium'}>{formatPrice(product.priceHT)} HT</span>
      <span className="text-ink-soft"> · {formatPrice(Math.round(product.priceHT * 120) / 100)} TTC</span>
    </span>
  )
}
