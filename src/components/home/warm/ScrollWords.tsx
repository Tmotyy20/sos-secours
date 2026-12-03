import type { CSSProperties } from 'react'

/**
 * Large statement whose words light up in a soft gradient while it scrolls into view
 * (progress `--p` set by ScrollFx, mode "words"). Lines are staggered on wide screens.
 * Without JS, `--p` falls back to 1: the text is fully visible.
 */
export function ScrollWords({
  lines,
  as: Tag = 'p',
  className = '',
  min = 0.15,
}: {
  lines: string[]
  as?: 'p' | 'h2' | 'blockquote'
  className?: string
  min?: number
}) {
  const words = lines.map((l) => l.split(' '))
  const total = words.flat().length
  const spread = 3 // words in the gradient between dim and lit
  let index = 0
  return (
    <Tag data-fx="words" className={className}>
      {words.map((line, li) => (
        <span key={li} className="block" style={{ paddingLeft: `calc(var(--stagger, 0) * ${li})` }}>
          {line.map((w, wi) => {
            const i = index++
            const style = { opacity: `clamp(${min}, calc((var(--p, 1) * ${total + spread} - ${i}) / ${spread}), 1)` } as CSSProperties
            return (
              <span key={wi} style={style}>
                {w}
                {wi < line.length - 1 ? ' ' : ''}
              </span>
            )
          })}{' '}
        </span>
      ))}
    </Tag>
  )
}
