'use client'

import { useEffect } from 'react'

/**
 * Scroll-driven animation engine for the home page (no dependency).
 *
 * Every element with `data-fx` receives a CSS variable `--p` (0 → 1) describing its progress
 * through the viewport; the stylesheet turns it into zooms, slides, parallax and fades.
 * Values are eased towards their target on each frame, which gives the soft, inertial feel
 * of the reference site without hijacking the native scroll.
 *
 * Modes:
 *  - hero:   window scroll over the first screen
 *  - sticky: progress through a tall container whose child is `position: sticky`
 *  - enter:  from the element's top at the bottom of the screen to its top at 35 % of the screen
 *  - words:  from the top at 85 % of the screen to the bottom at 50 % (statements lit word by word)
 *  - bottom: from entering at the bottom to fully visible (elements at the end of the page)
 *  - view:   whole crossing, from entering at the bottom to leaving at the top
 *
 * Elements with `.fx-reveal` get `data-in` once they enter the screen (CSS transitions).
 * With reduced motion, everything is set to its final state at once.
 */
type Item = { el: HTMLElement; mode: string; cur: number }

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

function target({ el, mode }: Item) {
  const vh = window.innerHeight
  if (mode === 'hero') return clamp(window.scrollY / vh)
  const r = el.getBoundingClientRect()
  switch (mode) {
    case 'sticky':
      return clamp(-r.top / Math.max(1, r.height - vh))
    case 'enter':
      return clamp((vh - r.top) / (vh * 0.65))
    case 'bottom':
      return clamp((vh - r.top) / Math.max(1, r.height))
    case 'words':
      return clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35))
    default:
      return clamp((vh - r.top) / (vh + r.height))
  }
}

export function ScrollFx({ root = '.home-warm' }: { root?: string }) {
  useEffect(() => {
    const scope = document.querySelector<HTMLElement>(root)
    if (!scope) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const items: Item[] = [...scope.querySelectorAll<HTMLElement>('[data-fx]')].map((el) => ({ el, mode: el.dataset.fx || 'view', cur: -1 }))
    const reveals = [...scope.querySelectorAll<HTMLElement>('.fx-reveal')]

    if (reduce) {
      items.forEach(({ el, mode }) => el.style.setProperty('--p', mode === 'hero' ? '0' : '1'))
      reveals.forEach((el) => (el.dataset.in = ''))
      return
    }

    // Reveals: hidden only once JS is running (content stays visible without JS).
    scope.dataset.fxReady = ''
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          ;(e.target as HTMLElement).dataset.in = ''
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -10% 0px' },
    )
    reveals.forEach((el) => io.observe(el))

    let frame = 0
    const tick = () => {
      frame = 0
      let moving = false
      for (const it of items) {
        const t = target(it)
        let next = it.cur < 0 ? t : it.cur + (t - it.cur) * 0.12
        if (Math.abs(next - t) < 0.0008) next = t
        else moving = true
        if (next !== it.cur) {
          it.cur = next
          it.el.style.setProperty('--p', next.toFixed(4))
        }
      }
      if (moving) frame = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      cancelAnimationFrame(frame)
      io.disconnect()
      delete scope.dataset.fxReady
    }
  }, [root])
  return null
}
