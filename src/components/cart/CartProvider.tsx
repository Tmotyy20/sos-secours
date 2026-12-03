'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type CartLine = { productId: number; slug: string; name: string; quantity: number; minQuantity: number }

type Cart = {
  lines: CartLine[]
  count: number
  ready: boolean
  add: (line: CartLine) => void
  setQuantity: (productId: number, quantity: number) => void
  remove: (productId: number) => void
  clear: () => void
}

const CartContext = createContext<Cart | null>(null)
const KEY = 'sos-secours.quote-cart'

/** Quote cart (no payment). Kept in this browser only: a per-visitor convenience. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from browser storage once
      if (raw) setLines(JSON.parse(raw))
    } catch {
      /* storage unavailable: start empty */
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* ignore */
    }
  }, [lines, ready])

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const found = prev.find((l) => l.productId === line.productId)
      if (found) return prev.map((l) => (l.productId === line.productId ? { ...l, quantity: l.quantity + line.quantity } : l))
      return [...prev, line]
    })
  }, [])
  const setQuantity = useCallback((productId: number, quantity: number) => {
    setLines((prev) => prev.map((l) => (l.productId === productId ? { ...l, quantity: Math.max(l.minQuantity, quantity) } : l)))
  }, [])
  const remove = useCallback((productId: number) => setLines((prev) => prev.filter((l) => l.productId !== productId)), [])
  const clear = useCallback(() => setLines([]), [])

  const value = useMemo(
    () => ({ lines, count: lines.reduce((a, l) => a + l.quantity, 0), ready, add, setQuantity, remove, clear }),
    [lines, ready, add, setQuantity, remove, clear],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
