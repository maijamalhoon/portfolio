'use client'

import { useEffect, useRef } from 'react'

/**
 * The name is set in a font with a width axis. Letters near the pointer grow
 * and the rest of the line gives up the space, so the line always fits.
 */
const words = ['Jamal', 'Yaqoob']

// Advance of each capital in em, at the narrowest and widest end of the axis.
const advance: Record<string, [number, number]> = {
  J: [0.3685, 1.087],
  A: [0.38, 1.195],
  M: [0.6045, 1.408],
  L: [0.254, 0.853],
  Y: [0.3985, 1.143],
  Q: [0.3685, 1.13],
  O: [0.3685, 1.13],
  B: [0.372, 1.097],
}

type Letter = { node: HTMLElement; min: number; max: number; t: number; aim: number; x: number }
type Row = { letters: Letter[]; room: number; size: number }

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Find the common base that makes the boosted letters add up to the room there is. */
function fit(row: Row, boost: number[]) {
  let low = -1
  let high = 1.5
  for (let i = 0; i < 18; i++) {
    const base = (low + high) / 2
    const total = row.letters.reduce(
      (sum, { min, max }, k) => sum + min + (max - min) * clamp(base + boost[k]),
      0,
    )
    if (total > row.room) high = base
    else low = base
  }
  row.letters.forEach((letter, k) => (letter.aim = clamp(low + boost[k])))
}

export function Name() {
  const root = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const host = root.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let rows: Row[] = []
    let frame = 0
    let visible = true
    let touched = false

    function measure() {
      const groups = new Map<number, HTMLElement[]>()
      for (const word of host.querySelectorAll<HTMLElement>('[data-word]')) {
        const list = groups.get(word.offsetTop) ?? []
        groups.set(word.offsetTop, [...list, word])
      }
      const size = parseFloat(getComputedStyle(host).fontSize)
      rows = Array.from(groups.values(), (group) => {
        const letters = group.flatMap((word) =>
          Array.from(word.querySelectorAll<HTMLElement>('i'), (node) => {
            const [min, max] = advance[node.textContent!.toUpperCase()]
            const box = node.getBoundingClientRect()
            const now = (box.width / size - min) / (max - min)
            return { node, min, max, t: clamp(now), aim: clamp(now), x: box.left + box.width / 2 }
          }),
        )
        const gap = group.length > 1 ? parseFloat(getComputedStyle(host).columnGap) || 0 : 0
        return { letters, size, room: (host.clientWidth - gap) / size }
      })
    }

    function render() {
      frame = 0
      let moving = false
      for (const row of rows) {
        for (const letter of row.letters) {
          const step = (letter.aim - letter.t) * 0.16
          if (Math.abs(step) > 0.0004) moving = true
          letter.t += step
          letter.node.style.setProperty('--w', (50 + 100 * letter.t).toFixed(2))
        }
      }
      if (moving && visible) frame = requestAnimationFrame(render)
    }

    function aim(x: number | null, y = 0) {
      if (!rows.length) return
      const top = host.getBoundingClientRect()
      rows.forEach((row, r) => {
        const middle = top.top + (top.height / rows.length) * (r + 0.5)
        const near = x === null ? 0 : Math.max(0, 1 - Math.abs(y - middle) / (innerHeight * 0.75))
        fit(
          row,
          row.letters.map(({ x: center }) =>
            x === null ? 0 : 0.62 * near * Math.exp(-(((x - center) / (row.size * 1.15)) ** 2)),
          ),
        )
      })
      if (!frame) frame = requestAnimationFrame(render)
    }

    function follow(event: PointerEvent) {
      if (!visible) return
      touched = true
      aim(event.clientX, event.clientY)
    }

    // Let the opening animation finish, then take over and show what the letters can do.
    let sweep = 0
    const start = setTimeout(() => {
      measure()
      aim(null)
      const began = performance.now()
      const span = host.getBoundingClientRect()
      function pass(now: number) {
        if (touched || !visible) return
        const part = (now - began) / 1500
        if (part >= 1) return aim(null)
        aim(span.left + span.width * part, span.top + span.height / 2)
        sweep = requestAnimationFrame(pass)
      }
      sweep = requestAnimationFrame(pass)
    }, 1300)

    const rest = () => aim(null)
    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    watch.observe(host)
    let width = innerWidth
    function resize() {
      if (innerWidth === width) return
      width = innerWidth
      measure()
      aim(null)
    }
    addEventListener('pointermove', follow, { passive: true })
    addEventListener('pointerdown', follow, { passive: true })
    document.documentElement.addEventListener('pointerleave', rest)
    addEventListener('resize', resize)
    return () => {
      clearTimeout(start)
      cancelAnimationFrame(sweep)
      cancelAnimationFrame(frame)
      watch.disconnect()
      removeEventListener('pointermove', follow)
      removeEventListener('pointerdown', follow)
      document.documentElement.removeEventListener('pointerleave', rest)
      removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <span className="sr-only">Jamal Yaqoob</span>
      <span className="name" aria-hidden="true" ref={root}>
        {words.map((word) => (
          <span key={word} data-word={word}>
            {word.split('').map((letter, i) => (
              <i key={i} style={{ animationDelay: `${i * 45}ms` }}>
                {letter}
              </i>
            ))}
          </span>
        ))}
      </span>
    </>
  )
}
