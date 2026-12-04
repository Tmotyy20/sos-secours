import type { CSSProperties, ReactNode } from 'react'

/*
 * Shared primitives of the design.md visual language (« Calme, Clarté & Transmission Humaine »):
 * wide container, mono chips, numbered tags, pill buttons, letters for staggered animations.
 */

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
)

/** Splits a text into letters, each with its index (--i) for staggered animations. */
export const Letters = ({ text, className, delay = 0 }: { text: string; className: string; delay?: number }) => (
  <>
    {[...text].map((ch, i) => (
      <span key={i} className={className} style={{ '--i': i, '--d': `${delay}ms` } as CSSProperties}>
        {ch === ' ' ? ' ' : ch}
      </span>
    ))}
  </>
)

export const Chip = ({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] leading-none tracking-tight ${
      tone === 'dark' ? 'bg-(--w-linen)/10 text-(--w-linen)/85' : 'bg-(--w-dark)/[0.07] text-(--w-dark)/80'
    }`}
  >
    {children}
  </span>
)

export const NumberTag = ({ n, label, tone = 'light' }: { n: number; label: string; tone?: 'dark' | 'light' }) => (
  <p className="flex items-center gap-2 text-xs">
    <span className={`flex size-5 items-center justify-center rounded-[4px] font-mono text-[10px] ${tone === 'light' ? 'bg-(--w-linen)/20' : 'bg-(--w-dark)/10'}`}>{n}</span>
    <span className={`rounded-full px-2 py-0.5 ${tone === 'light' ? 'bg-(--w-linen)/20' : 'bg-(--w-dark)/10'}`}>{label}</span>
  </p>
)

export const pillButton = (tone: 'linen' | 'accent' | 'outline') =>
  `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 ${
    tone === 'linen'
      ? 'bg-(--w-linen) text-(--w-dark) hover:bg-white'
      : tone === 'accent'
        ? 'bg-(--w-accent) text-(--w-linen) hover:bg-[#9e3125]'
        : 'border border-current hover:bg-(--w-linen) hover:text-(--w-dark)'
  }`

/** The four featured courses (design.md §3), used by the home page and the footer. */
export const FEATURED = [
  { short: 'PSC', href: '/formations/psc1-prevention-et-secours-civiques' },
  { short: 'SST · initial & MAC', href: '/formations/sst-sauveteur-secouriste-du-travail' },
  { short: 'GQS', href: '/formations/gestes-qui-sauvent' },
  { short: 'DAE · Pédiatrie', href: '/formations' },
] as const
