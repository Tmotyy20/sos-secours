/**
 * Mandatory POC notice (CLAUDE.md §0): demo data must never pass for real data.
 */
export function DemoBanner() {
  return (
    <div role="note" className="relative z-50 border-b border-line bg-ivory-deep px-4 py-1.5 text-center font-mono text-[10px] tracking-[0.06em] text-ink-soft sm:text-[11px]">
      Prototype · Données de démonstration : sessions, notes, stocks et inscriptions sont fictifs
    </div>
  )
}
