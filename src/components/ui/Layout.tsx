import type { ReactNode } from 'react'

import { Arch } from '../home/warm/Illustrations'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
}

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-24 sm:py-36 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}) {
  return (
    <header className={`max-w-3xl ${Tag === 'h2' ? 'fx-reveal' : ''} ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <Tag className={Tag === 'h1' ? 'text-display' : 'text-title'}>
        {/* Page titles rise from behind a mask on load */}
        {Tag === 'h1' && typeof title === 'string' ? (
          <span className="fx-line">
            <span>{title}</span>
          </span>
        ) : (
          title
        )}
      </Tag>
      {intro && <div className="mt-6 text-lg leading-relaxed text-ink-soft">{intro}</div>}
    </header>
  )
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <div data-fx="leave" className="on-dark relative flex min-h-[58svh] flex-col justify-end overflow-hidden">
      {/* Warm light, as on the home page: stands in for the photo to come */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 70% at 75% 25%, rgba(232,186,140,0.26), transparent 62%), radial-gradient(40% 55% at 10% 95%, rgba(184,58,45,0.2), transparent 70%), linear-gradient(180deg, #2a2520 0%, #1c1b19 80%)',
        }}
      />
      <Arch className="absolute top-[12%] right-[-6%] h-[95%] text-(--w-linen)/10 max-sm:hidden" />
      <Container className="relative pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div className="fx-leave">
          <div className="reveal">
            <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
            {children}
          </div>
        </div>
      </Container>
    </div>
  )
}

/** Visible marker on any demo figure (CLAUDE.md §0). */
export function DemoTag({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-ink/[0.07] px-2.5 py-1 font-mono text-[11px] leading-none text-ink-soft ${className}`}>
      <span className="size-1.5 rounded-full bg-accent" aria-hidden />
      Données de démonstration
    </span>
  )
}

/**
 * Placeholder while real photos are not supplied. Never a stock image.
 * On scroll, the frame opens up while the picture zooms out inside it (`fx-photo`).
 */
export function PhotoSlot({ label, className = '', tone = 'light' }: { label: string; className?: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div
      role="img"
      aria-label={`Photo à fournir : ${label}`}
      data-fx="view"
      className={`fx-photo relative flex items-end overflow-hidden rounded-[6px] ${dark ? 'bg-[#2a2520] text-(--w-linen)/70' : 'bg-[#e6dccd] text-(--w-dark)/60'} ${className}`}
    >
      <div
        aria-hidden
        className="fx-photo-inner absolute inset-0"
        style={{
          backgroundImage: dark
            ? 'radial-gradient(60% 70% at 70% 25%, rgba(232,186,140,.3), transparent 65%), linear-gradient(180deg, #3a2e26, #1c1b19)'
            : 'radial-gradient(60% 70% at 70% 22%, rgba(255,246,230,.9), transparent 65%), radial-gradient(50% 60% at 10% 95%, rgba(184,58,45,.18), transparent 70%), linear-gradient(160deg, #eadfcd, #d9c9b3)',
        }}
      />
      <span className="relative m-4 rounded-full bg-black/10 px-2.5 py-1 font-mono text-[10px] leading-none">Photo à fournir · {label}</span>
    </div>
  )
}

export function ToConfirm({ children }: { children: ReactNode }) {
  return <mark className="bg-transparent text-accent">[À CONFIRMER CLIENT : {children}]</mark>
}
