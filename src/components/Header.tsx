'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { NAV } from '@/lib/site'

import { useCart } from './cart/CartProvider'
import { Logo } from './Logo'
import { buttonClass } from './ui/Button'
import { BagIcon, CloseIcon, MenuIcon } from './ui/Icons'

function CartLink() {
  const { count, lines, ready } = useCart()
  const n = lines.length
  return (
    <Link href="/boutique/panier" className="relative flex size-10 items-center justify-center text-ink hover:text-accent" aria-label={`Panier de devis${ready && n ? `, ${n} produit${n > 1 ? 's' : ''}` : ''}`}>
      <BagIcon />
      {ready && count > 0 && (
        <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-ivory">{n}</span>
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

  // The home page (design test from design.md) has its own header.
  if (pathname === '/') return null

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-3 px-4 min-[360px]:px-5 sm:gap-6 sm:px-8 lg:px-12">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="relative py-2 text-[13px] whitespace-nowrap tracking-[0.04em] text-ink-soft transition-colors hover:text-ink aria-[current=page]:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <CartLink />
          <Link href="/devis" aria-label="Demander un devis" className={buttonClass('primary', 'px-3.5! py-2.5! whitespace-nowrap sm:px-5! sm:py-3!')}>
            <span className="sm:hidden">Devis</span>
            <span className="max-sm:hidden">Demander un devis</span>
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-ivory xl:hidden">
          <nav aria-label="Navigation mobile" className="px-5 pt-6 pb-10 sm:px-8">
            <ul className="divide-y divide-line border-y border-line">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className="flex items-center justify-between py-5 font-serif text-[1.75rem] aria-[current=page]:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/devis" className={buttonClass('primary', 'mt-8 w-full')}>
              Demander un devis
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
