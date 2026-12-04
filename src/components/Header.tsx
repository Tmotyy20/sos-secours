'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { NAV } from '@/lib/site'

import { useCart } from './cart/CartProvider'
import { ThemeToggle } from './ThemeToggle'
import { BagIcon } from './ui/Icons'

/*
 * Site header (design.md): floating pills over the page, no bar. Logo, concise navigation,
 * quote cart and a permanent « Demander un devis » button. Below `lg`, a full-screen menu.
 */

/** White pills in light mode (as on the client's sales page), anthracite in dark mode: see `.nav-pill`. */
const pill = 'nav-pill rounded-full backdrop-blur-md'

function CartLink() {
  const { count, lines, ready } = useCart()
  const n = lines.length
  return (
    <Link
      href="/boutique/panier"
      className={`relative flex size-9 items-center justify-center transition-colors hover:text-accent ${pill}`}
      aria-label={`Panier de devis${ready && n ? `, ${n} produit${n > 1 ? 's' : ''}` : ''}`}
    >
      <BagIcon className="size-4" />
      {ready && count > 0 && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-(--w-accent) px-1 font-mono text-[10px] text-white">{n}</span>
      )}
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-2 px-4 pt-4 sm:px-8 lg:px-10">
        <Link href="/" aria-label="SOS SECOURS, accueil" className={`pointer-events-auto px-4 py-2 font-serif text-[17px] whitespace-nowrap tracking-[0.04em] [font-variation-settings:'SOFT'_100,'WONK'_1] ${pill}`}>
          SOS-Secours
        </Link>
        <div className="pointer-events-auto flex items-center gap-1.5">
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className={`flex items-center p-1 text-[13px] ${pill}`}>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? 'page' : undefined}
                    className="block rounded-full px-3.5 py-1.5 whitespace-nowrap transition-colors hover:bg-ink/[0.07] aria-[current=page]:bg-ink aria-[current=page]:text-ivory"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <CartLink />
          <ThemeToggle className={`flex size-9 items-center justify-center transition-colors hover:text-accent ${pill}`} />
          <Link href="/devis" aria-label="Demander un devis" className="rounded-full bg-(--w-accent) px-4 py-2 text-[13px] font-medium whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#b84a10]">
            <span className="sm:hidden">Devis</span>
            <span className="max-sm:hidden">Demander un devis</span> <span aria-hidden>↗</span>
          </Link>
          <button
            type="button"
            className={`flex size-9 items-center justify-center lg:hidden ${pill}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <span aria-hidden className="relative block size-4 before:absolute before:top-1/2 before:left-0 before:h-px before:w-4 before:rotate-45 before:bg-current after:absolute after:top-1/2 after:left-0 after:h-px after:w-4 after:-rotate-45 after:bg-current" />
            ) : (
              <span aria-hidden className="block h-px w-4 bg-current shadow-[0_5px_0_currentColor,0_-5px_0_currentColor]" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="pointer-events-auto fixed inset-0 -z-10 overflow-y-auto bg-ivory text-ink lg:hidden">
          <nav aria-label="Navigation mobile" className="px-5 pt-32 pb-10 sm:px-8">
            <ul>
              {NAV.map((item, i) => (
                <li key={item.href} className="reveal border-b border-line" style={{ animationDelay: `${i * 50}ms` }}>
                  <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className="flex items-baseline gap-4 py-4 text-[2rem] leading-none tracking-[-0.04em] aria-[current=page]:text-accent">
                    <span className="font-mono text-xs text-ink-mute">0{i + 1}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/devis" className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-(--w-accent) px-5 py-3.5 text-sm font-medium text-white">
              Demander un devis <span aria-hidden>↗</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
