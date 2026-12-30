'use client'

import { useEffect } from 'react'

/**
 * A headline still squeezed together can need fewer lines than it will once it is wide.
 * This keeps the room for all of them, so the text below stays where it is.
 */
function reserve(headlines: HTMLElement[]) {
  const below = headlines.filter((node) => node.getBoundingClientRect().top > innerHeight)
  for (const { style } of below) {
    style.transition = 'none'
    style.fontStretch = 'var(--stretch, 100%)'
  }
  const heights = below.map((node) => node.offsetHeight)
  for (const { style } of below) style.fontStretch = ''
  void document.body.offsetHeight
  below.forEach(({ style }, i) => {
    style.transition = ''
    style.minHeight = heights[i] + 'px'
  })
}

/**
 * Marks each [data-in] element the first time it is scrolled into view.
 * The movement itself lives in CSS and runs only when <html> has the class
 * "motion", which the layout sets for visitors who have not asked for less of it.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('motion')) return
    root.dataset.moving = ''
    const release = (event: Event) => {
      ;(event.currentTarget as HTMLElement).style.minHeight = ''
    }
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Anything already above the screen has been passed, so show it as well.
          if (!isIntersecting && boundingClientRect.bottom > 0) continue
          target.setAttribute('data-seen', '')
          seen.unobserve(target)
          target.addEventListener('transitionend', release, { once: true })
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    const collect = () => {
      const waiting = [...document.querySelectorAll<HTMLElement>('[data-in]:not([data-seen])')]
      reserve(
        waiting.filter((element) => element.dataset.in === 'press' && !element.style.minHeight),
      )
      waiting.forEach((element) => seen.observe(element))
    }
    collect()
    const pages = new MutationObserver(collect)
    pages.observe(document.body, { childList: true, subtree: true })
    return () => {
      seen.disconnect()
      pages.disconnect()
    }
  }, [])
  useEffect(() => {
    // A link straight to a section lands short while the headline font is still arriving.
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    const hands = ['wheel', 'touchstart', 'keydown'] as const
    let moved = false
    const stop = () => {
      moved = true
    }
    hands.forEach((event) => addEventListener(event, stop, { passive: true }))
    document.fonts.ready.then(() => {
      if (!moved) target.scrollIntoView({ behavior: 'instant' })
    })
    return () => {
      stop()
      hands.forEach((event) => removeEventListener(event, stop))
    }
  }, [])
  return null
}
