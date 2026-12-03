import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { ArrowRight } from './Icons'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light'

const styles: Record<Variant, string> = {
  primary: 'bg-ink text-ivory hover:bg-accent-strong',
  secondary: 'border border-ink text-ink hover:bg-ink hover:text-ivory',
  ghost: 'text-ink hover:text-accent px-0!',
  light: 'bg-ivory text-ink hover:bg-paper',
}

export const buttonClass = (variant: Variant = 'primary', extra = '') =>
  `group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 disabled:opacity-50 ${styles[variant]} ${extra}`

type Props = { variant?: Variant; arrow?: boolean; children: ReactNode; className?: string }

export function ButtonLink({ href, variant = 'primary', arrow, children, className = '', ...rest }: Props & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  )
}

export function Button({ variant = 'primary', arrow, children, className = '', ...rest }: Props & ComponentProps<'button'>) {
  return (
    <button className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </button>
  )
}
