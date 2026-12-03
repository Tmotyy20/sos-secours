'use client'

import { useEffect, useRef } from 'react'

/**
 * Animates the number at the start of `value` ("4,73/5", "96,6 %", "135") from 0 when it enters the screen.
 * The final text is rendered on the server, so it stays correct without JS or with reduced motion.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    const m = value.match(/^(\d+(?:,\d+)?)(.*)$/)
    if (!el || !m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = Number(m[1].replace(',', '.'))
    const decimals = m[1].split(',')[1]?.length ?? 0
    const fmt = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + m[2]
    if (el.getBoundingClientRect().top > window.innerHeight) el.textContent = fmt(0)
    let frame = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1600)
        el.textContent = fmt(target * (1 - Math.pow(1 - t, 4)))
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { rootMargin: '0px 0px -15% 0px' })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <dd ref={ref as never} className={className}>{value}</dd>
}
