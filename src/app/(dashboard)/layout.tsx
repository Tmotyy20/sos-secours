import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/inter'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import '../(frontend)/styles.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { default: 'Tableau de bord · SOS SECOURS', template: '%s · Tableau de bord' },
  robots: { index: false, follow: false },
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh bg-paper">{children}</body>
    </html>
  )
}
