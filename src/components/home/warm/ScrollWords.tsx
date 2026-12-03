'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Large statement whose words light up one by one while it scrolls into view.
 * Lines are staggered (each one starts a little further right on wide screens).
 * With reduced motion, every word is shown at full strength.
 */
export function ScrollWords({
  lines,
  as: Tag = 'p',
  className = '',
  dim = 'opacity-25',
}: {
  lines: string[]
  as?: 'p' | 'h2' | 'blockquote'
  className?: string
  dim?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const words = lines.map((l) => l.split(' '))
  const total = words.flat().length
  const [lit, setLit] = useState(total)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the block enters the lower part of the screen, 1 when it reaches the upper third
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height + vh * 0.25)))
      setLit(Math.round(p * total))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [total])

  let index = 0
  return (
    <Tag ref={ref as never} className={className}>
      {words.map((line, li) => (
        <span key={li} className="block" style={{ paddingLeft: `calc(var(--stagger, 0) * ${li})` }}>
          {line.map((w, wi) => {
            const on = index++ < lit
            return (
              <span key={wi} className={`transition-opacity duration-500 ${on ? 'opacity-100' : dim}`}>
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
