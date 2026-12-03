import type { Metadata, Viewport } from 'next'
import React from 'react'

import { DemoBanner } from '@/components/DemoBanner'
import './styles.css'

export const metadata: Metadata = {
  title: {
    default: 'SOS SECOURS',
    template: '%s · SOS SECOURS',
  },
  description: 'Organisme de formation à la sécurité.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#f7f4ee',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh">
        <DemoBanner />
        <main id="content">{children}</main>
      </body>
    </html>
  )
}
