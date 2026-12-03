'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Site-wide scroll animation engine (no dependency), mounted once in the root layout and
 * restarted on every navigation.
 *
 * 1. Progress: every element with `data-fx` receives a CSS variable `--p` (0 → 1) describing
 *    its progress through the viewport; the stylesheet turns it into zooms, slides and parallax.
 *    Values are eased on each frame, which gives a soft, inertial feel without hijacking the
 *    native scroll. Modes:
 *     - hero:   window scroll over the first screen
 *     - sticky: progress through a tall container whose child is `position: sticky`
 *     - enter:  from the element's top at the bottom of the screen to its top at 35 % of the screen
 *     - leave:  from the element's top at the top of the screen to its bottom there (page headers)
 *     - words:  from the top at 85 % of the screen to the bottom at 50 % (statements lit word by word)
 *     - bottom: from entering at the bottom to fully visible (elements at the end of the page)
 *     - view:   whole crossing, from entering at the bottom to leaving at the top
 *
 * 2. Reveals: `.fx-reveal` elements and the children of `[data-fx-stagger]` that start below the
 *    fold are hidden (`data-fx-wait`) and rise into place when they enter the screen; items entering
 *    together are staggered. Elements the engine never registered stay visible, so content added
 *    later (filters, client updates) can never be left hidden.
 *
 * Without JS, `--p` falls back to its final value in CSS and nothing is hidden.
 * With reduced motion, the engine does nothing and CSS shows final states.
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
    case 'leave':
      return clamp(-r.top / Math.max(1, r.height))
    case 'bottom':
      return clamp((vh - r.top) / Math.max(1, r.height))
    case 'words':
      return clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35))
    default:
      return clamp((vh - r.top) / (vh + r.height))
  }
}

export function ScrollFx() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items: Item[] = [...document.querySelectorAll<HTMLElement>('[data-fx]')].map((el) => ({ el, mode: el.dataset.fx || 'view', cur: -1 }))

    // Reveals: only what starts below the fold, so nothing visible blinks on load.
    const fold = window.innerHeight * 0.95
    const reveals = [...document.querySelectorAll<HTMLElement>('.fx-reveal, [data-fx-stagger] > *')].filter(
      (el) => el.getBoundingClientRect().top > fold,
    )
    const timers = new Set<number>()
    const show = (el: HTMLElement, delay: number) => {
      el.style.setProperty('--d', `${delay}ms`)
      delete el.dataset.fxWait
      // Hand transitions back to the element (hover effects) once the reveal is over.
      const t = window.setTimeout(() => {
        delete el.dataset.fxAnim
        el.style.removeProperty('--d')
        timers.delete(t)
      }, 1400 + delay)
      timers.add(t)
    }
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          show(e.target as HTMLElement, Math.min(n++, 6) * 90)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    reveals.forEach((el) => {
      el.dataset.fxAnim = ''
      el.dataset.fxWait = ''
      io.observe(el)
    })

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
      timers.forEach((t) => window.clearTimeout(t))
      reveals.forEach((el) => {
        delete el.dataset.fxWait
        delete el.dataset.fxAnim
      })
    }
  }, [pathname])

  return null
}
