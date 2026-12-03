import Link from 'next/link'

/** Typographic logo, used until the vector logo is supplied. */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link href="/" aria-label="SOS SECOURS, accueil" className={`flex items-baseline gap-2 ${tone === 'light' ? 'text-ivory' : 'text-ink'}`}>
      <span className="font-serif text-[1.65rem] leading-none font-semibold tracking-[0.04em]">SOS</span>
      <span className="text-[11px] font-medium tracking-[0.22em] whitespace-nowrap uppercase min-[360px]:tracking-[0.34em]">
        Secours<span className="ml-0.5 inline-block size-1.5 translate-y-[-1px] bg-accent" aria-hidden />
      </span>
    </Link>
  )
}
