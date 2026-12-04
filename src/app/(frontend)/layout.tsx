import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/inter'
import '@fontsource-variable/newsreader'
import type { Metadata, Viewport } from 'next'
import React from 'react'

import { CartProvider } from '@/components/cart/CartProvider'
import { DemoBanner } from '@/components/DemoBanner'
import { Footer } from '@/components/Footer'
import { ScrollFx } from '@/components/fx/ScrollFx'
import { Header } from '@/components/Header'
import { THEME_SCRIPT } from '@/components/ThemeToggle'
import './styles.css'

// Content comes from the database at request time (nothing is prerendered at build time).
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    default: 'SOS SECOURS · Formation à la sécurité',
    template: '%s · SOS SECOURS',
  },
  description:
    'Organisme de formation à la sécurité : secourisme, incendie, risque électrique. Pour les équipes du luxe et du BTP.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
          Aller au contenu
        </a>
        <CartProvider>
          <DemoBanner />
          <Header />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ScrollFx />
        </CartProvider>
      </body>
    </html>
  )
}
