/*
 * Line illustrations for the design test (design.md): thin strokes, currentColor,
 * used where real photos are still missing.
 */
type P = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Heart with a pulse line: first aid (PSC). */
export const HeartPulse = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <path d="M60 98 C30 78 14 62 14 42 C14 28 25 18 38 18 C48 18 55 24 60 32 C65 24 72 18 82 18 C95 18 106 28 106 42 C106 62 90 78 60 98 Z" />
    <path d="M22 58 H44 L50 46 L58 72 L66 38 L72 58 H98" />
  </svg>
)

/** Safety helmet with a cross: workplace first aid (SST). */
export const Helmet = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <path d="M18 78 C18 50 36 30 60 30 C84 30 102 50 102 78" />
    <path d="M10 78 H110 C110 84 106 88 100 88 H20 C14 88 10 84 10 78 Z" />
    <path d="M50 30 V44 M70 30 V44" />
    <path d="M60 50 V68 M51 59 H69" />
  </svg>
)

/** Two open hands: life-saving gestures (GQS). */
export const Hands = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <path d="M58 92 L36 70 C32 66 32 60 36 56 L44 48 M44 48 L40 30 C39 26 42 23 46 23 C49 23 51 25 52 28 L56 46" />
    <path d="M62 92 L84 70 C88 66 88 60 84 56 L76 48 M76 48 L80 30 C81 26 78 23 74 23 C71 23 69 25 68 28 L64 46" />
    <path d="M60 64 C54 58 48 55 48 50 C48 46 51 44 54 44 C57 44 59 46 60 48 C61 46 63 44 66 44 C69 44 72 46 72 50 C72 55 66 58 60 64 Z" />
  </svg>
)

/** Defibrillator: heart and lightning (DAE). */
export const Defibrillator = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <rect x="20" y="26" width="80" height="70" rx="10" />
    <path d="M44 26 V18 H76 V26" />
    <path d="M60 82 C44 72 36 64 36 54 C36 47 41 42 48 42 C53 42 57 45 60 49 C63 45 67 42 72 42 C79 42 84 47 84 54 C84 64 76 72 60 82 Z" />
    <path d="M62 50 L54 62 H64 L57 74" />
  </svg>
)

/** Concentric circles: practice and repetition. */
export const Circles = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <circle cx="48" cy="60" r="34" />
    <circle cx="40" cy="68" r="22" />
    <circle cx="34" cy="74" r="11" />
    <circle cx="30" cy="78" r="3" />
  </svg>
)

/** Rising sun: calm and kindness. */
export const Sun = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <circle cx="60" cy="60" r="14" />
    {Array.from({ length: 24 }, (_, i) => {
      const a = (i * Math.PI * 2) / 24
      const r1 = 22
      const r2 = i % 2 ? 38 : 46
      return <path key={i} d={`M${60 + r1 * Math.cos(a)} ${60 + r1 * Math.sin(a)} L${60 + r2 * Math.cos(a)} ${60 + r2 * Math.sin(a)}`} />
    })}
  </svg>
)

/** Folded memo card: anchoring and follow-up. */
export const Memo = ({ className }: P) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden {...base}>
    <path d="M28 18 H78 L94 34 V102 H28 Z" />
    <path d="M78 18 V34 H94" />
    <path d="M40 50 H80 M40 62 H80 M40 74 H66" />
    <path d="M40 88 L46 94 L58 82" />
  </svg>
)

/** Window arch: a bright training room (hero background). */
export const Arch = ({ className }: P) => (
  <svg viewBox="0 0 400 520" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={1}>
    <path d="M20 520 V200 C20 100 100 20 200 20 C300 20 380 100 380 200 V520" />
    <path d="M60 520 V210 C60 128 124 60 200 60 C276 60 340 128 340 210 V520" />
    <path d="M200 60 V520 M60 300 H340" />
  </svg>
)
