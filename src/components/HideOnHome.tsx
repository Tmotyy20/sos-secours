'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

/** Hides shared chrome (the footer) on the home page, which brings its own (design test from design.md). */
export function HideOnHome({ children }: { children: ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>
}
