import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
}

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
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
    <div data-fx="leave" className="overflow-hidden border-b border-line">
      <Container className="pt-14 pb-14 sm:pt-20 sm:pb-20">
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
    <span className={`inline-flex items-center gap-1.5 border border-line bg-paper px-2 py-0.5 text-[11px] tracking-wide text-ink-soft ${className}`}>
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
      className={`fx-photo relative flex items-end overflow-hidden ${dark ? 'bg-[#2c3036] text-ivory/70' : 'bg-ivory-deep text-ink-mute'} ${className}`}
    >
      <div
        aria-hidden
        className="fx-photo-inner absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(70% 60% at 70% 25%, ${dark ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.55)'}, transparent 70%), repeating-linear-gradient(135deg, transparent 0 14px, ${dark ? 'rgba(255,255,255,.035)' : 'rgba(35,38,43,.035)'} 14px 15px)`,
        }}
      />
      <span className="relative m-4 text-[11px] tracking-[0.14em] uppercase">Photo à fournir · {label}</span>
    </div>
  )
}

export function ToConfirm({ children }: { children: ReactNode }) {
  return <mark className="bg-transparent text-accent">[À CONFIRMER CLIENT : {children}]</mark>
}
