'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navigation } from '@/data/profile'
import { Signature } from './Signature'

function ThemeButton() {
  const path = usePathname()
  function syncBrowserColor() {
    const color = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }
  useEffect(() => {
    syncBrowserColor()
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    function followSystem() {
      try {
        if (localStorage.getItem('theme')) return
      } catch {
        /* Storage is optional. */
      }
      document.documentElement.dataset.theme = system.matches ? 'dark' : 'light'
      syncBrowserColor()
    }
    system.addEventListener('change', followSystem)
    return () => system.removeEventListener('change', followSystem)
  }, [path])

  function toggle() {
    const root = document.documentElement
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = theme
    syncBrowserColor()
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* Storage is optional. */
    }
  }
  return (
    <button className="icon-btn theme" onClick={toggle}>
      <span className="light-only">
        <Moon size={21} />
        <span className="sr-only">Use dark theme</span>
      </span>
      <span className="dark-only">
        <Sun size={22} />
        <span className="sr-only">Use light theme</span>
      </span>
    </button>
  )
}

function Underline() {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 8" preserveAspectRatio="none">
      <path fill="currentColor" d="M0 6Q28-2 80 3L78 6Q41 4 3 8Z" />
    </svg>
  )
}

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState('home')
  const menuRef = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    // Sections without a place in the menu count too, so that no other one lights up for them.
    const ids = ['home', ...navigation.map(([id]) => id), 'hire', 'stack', 'contact']
    let frame = 0
    function update() {
      frame = 0
      const threshold = Math.max(135, innerHeight * 0.34)
      const current = ids.findLast((id) => {
        const node = document.getElementById(id)
        // A section that is still streaming in has no boxes, and would read as top: 0.
        return node?.getClientRects().length && node.getBoundingClientRect().top <= threshold
      })
      const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      setSection(atBottom ? 'contact' : (current ?? 'home'))
      header.current?.toggleAttribute('data-scrolled', window.scrollY > 18)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // The page grows as content arrives, which moves the sections without a scroll event.
    const growth = new ResizeObserver(schedule)
    growth.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      growth.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [path])
  useEffect(() => {
    if (!open) return
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuRef.current?.focus()
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header ref={header} className="site-header">
      <div className="wrap nav-bar">
        <Link
          className="brand"
          href="/#home"
          aria-label="Jamal Yaqoob home"
          onClick={() => setOpen(false)}
        >
          <Signature />
        </Link>
        <div className="nav-actions">
          <ThemeButton />
          <Link
            className="btn talk"
            href="/#hire"
            aria-current={section === 'hire' ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight size={18} />
          </Link>
          <button
            className="menu-button icon-btn"
            ref={menuRef}
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" className={open ? 'open' : ''} aria-label="Main">
          {navigation.map(([id, title]) => (
            <Link
              key={id}
              href={id === 'work' && path !== '/' ? '/work' : '/#' + id}
              aria-current={
                (path === '/' || section === 'contact'
                  ? section
                  : path.startsWith('/work') && 'work') === id
                  ? 'location'
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {title}
              <Underline />
            </Link>
          ))}
          <Link
            href="/cv"
            aria-current={path === '/cv' && section !== 'contact' ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            CV
            <Underline />
          </Link>
        </nav>
      </div>
    </header>
  )
}
