'use client'

import { useState } from 'react'

import { SITE } from '@/lib/site'

/** The map is a third-party embed: nothing is loaded until the visitor asks for it (CLAUDE.md §4). */
export function MapOnConsent() {
  const [shown, setShown] = useState(false)
  const query = encodeURIComponent(`${SITE.address.street}, ${SITE.address.postcode} ${SITE.address.city}`)
  if (shown) {
    return (
      <iframe
        title="Plan d’accès SOS SECOURS"
        className="aspect-[4/3] w-full border border-line"
        loading="lazy"
        referrerPolicy="no-referrer"
        src="https://www.openstreetmap.org/export/embed.html?bbox=1.985%2C48.770%2C2.025%2C48.790&layer=mapnik"
      />
    )
  }
  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 border border-line bg-ivory-deep p-6 text-center">
      <p className="text-sm text-ink-soft">La carte est fournie par OpenStreetMap. Son affichage transmet votre adresse IP à ce service.</p>
      <button type="button" onClick={() => setShown(true)} className="border border-ink px-5 py-3 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-ink hover:text-ivory">
        Afficher la carte
      </button>
      <a href={`https://www.openstreetmap.org/search?query=${query}`} className="link-underline text-xs" rel="noopener noreferrer" target="_blank">Ouvrir dans OpenStreetMap</a>
    </div>
  )
}
