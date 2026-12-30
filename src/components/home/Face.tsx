'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

/**
 * The ink portrait, with the eyes and the steam redrawn on top so they can move.
 * Everything in the SVG uses the pixel coordinates of the drawing (1536 × 1024).
 */
const eyes = [
  {
    x: 705.8,
    y: 257.4,
    open: 'M685 263.5Q695 251 707 249.4 719 250 730.5 263.2 718 268.3 706 267.6 694 267 685 263.5Z',
    lash: 'M685 263.5Q696 269.8 707 269.6 719 269.2 730.5 263.2',
  },
  {
    x: 817.8,
    y: 250.6,
    open: 'M794 259.5Q805 246 817.5 244.6 829 245.4 839.5 254 829 260 817 260 804 260.2 794 259.5Z',
    lash: 'M794 259.5Q806 263 817.5 262.6 830 261.4 839.5 254',
  },
]

export function Face() {
  const root = useRef<HTMLButtonElement>(null)
  const [wink, setWink] = useState(false)

  useEffect(() => {
    if (!wink) return
    const timer = setTimeout(() => setWink(false), 420)
    return () => clearTimeout(timer)
  }, [wink])

  useEffect(() => {
    const host = root.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const irises = host.querySelectorAll<SVGGElement>('[data-iris]')
    const lids = host.querySelector<SVGGElement>('[data-lids]')!
    let frame = 0
    let visible = true
    let last = 0
    const at = { x: 0, y: 0 }
    const aim = { x: 0, y: 0 }

    function draw() {
      frame = 0
      at.x += (aim.x - at.x) * 0.18
      at.y += (aim.y - at.y) * 0.18
      for (const iris of irises) {
        iris.setAttribute('transform', `translate(${at.x.toFixed(2)} ${at.y.toFixed(2)})`)
      }
      if (visible && Math.abs(aim.x - at.x) + Math.abs(aim.y - at.y) > 0.04) {
        frame = requestAnimationFrame(draw)
      }
    }
    function look(x: number, y: number) {
      const box = host.getBoundingClientRect()
      const dx = x - (box.left + box.width * 0.496)
      const dy = y - (box.top + box.height * 0.248)
      const far = Math.hypot(dx, dy) || 1
      const pull = Math.min(1, far / 260)
      aim.x = (dx / far) * 7.5 * pull
      aim.y = (dy / far) * 3.2 * pull
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function follow(event: PointerEvent) {
      last = performance.now()
      if (visible) look(event.clientX, event.clientY)
    }

    // Blink now and then. With no pointer around, look about the page instead.
    let blink = 0
    function life() {
      if (visible) {
        lids.setAttribute('class', 'blink')
        if (performance.now() - last > 6000) {
          look(innerWidth * (0.1 + Math.random() * 0.8), innerHeight * (0.1 + Math.random() * 0.8))
        }
      }
      blink = window.setTimeout(life, 2400 + Math.random() * 3600)
    }
    const open = () => lids.removeAttribute('class')
    lids.addEventListener('animationend', open)
    blink = window.setTimeout(life, 1800)

    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    watch.observe(host)
    addEventListener('pointermove', follow, { passive: true })
    addEventListener('pointerdown', follow, { passive: true })
    return () => {
      clearTimeout(blink)
      cancelAnimationFrame(frame)
      watch.disconnect()
      lids.removeEventListener('animationend', open)
      removeEventListener('pointermove', follow)
      removeEventListener('pointerdown', follow)
    }
  }, [])

  return (
    <button
      type="button"
      ref={root}
      className={'face' + (wink ? ' is-winking' : '')}
      aria-label="Make the portrait wink"
      onClick={() => setWink(true)}
    >
      <span className="sun" aria-hidden="true" />
      <Image
        src="/media/jamal-figure.webp"
        alt="Ink drawing of Jamal at a laptop, with a mug of tea and a plant"
        preload
        width={1536}
        height={1024}
        quality={90}
        sizes="(max-width: 639px) 128vw, (max-width: 1000px) 100vw, 62vw"
      />
      <svg viewBox="0 0 1536 1024" aria-hidden="true">
        <defs>
          {eyes.map(({ open }, i) => (
            <clipPath id={'eye-' + i} key={i}>
              <path d={open} />
            </clipPath>
          ))}
        </defs>
        {eyes.map(({ x, y, open }, i) => (
          <g clipPath={`url(#eye-${i})`} key={i}>
            <path d={open} fill="#fbfaf7" />
            <g data-iris>
              <circle cx={x} cy={y} r="11.6" fill="#141210" />
              <circle cx={x + 2.6} cy={y - 3} r="2.1" fill="#fbfaf7" />
            </g>
          </g>
        ))}
        <g data-lids>
          {eyes.map(({ open, lash }, i) => (
            <g className={'lid lid-' + i} key={i}>
              <path d={open} fill="#e9e6df" />
              <path d={lash} fill="none" stroke="#141210" strokeWidth="3.2" strokeLinecap="round" />
            </g>
          ))}
        </g>
        <g
          className="steam"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M116 686Q130 704 118 724 92 752 114 786" />
          <path d="M140 726Q152 740 138 756 124 770 134 790" />
        </g>
      </svg>
    </button>
  )
}
