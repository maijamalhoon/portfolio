'use client'

import { ArrowRight, ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { whatsapp } from '@/data/contact'
import { profile } from '@/data/profile'
import { Pile } from './pile/Pile'
import './footer.css'

function CopyEmail() {
  const [notice, setNotice] = useState('')
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [notice])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setNotice('Copied!')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email-address')!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
      setNotice('Email selected. Copy it to use it.')
    }
  }
  return (
    <button type="button" className="icon-btn copy" aria-label="Copy email address" onClick={copy}>
      {notice === 'Copied!' ? <Check /> : <Copy />}
      <span role="status">{notice}</span>
    </button>
  )
}

export function Footer() {
  const stage = useRef<HTMLElement>(null)
  return (
    <footer id="contact" ref={stage}>
      <div className="wrap contact-top">
        <h2 data-in="press">Let’s talk</h2>
        <div className="contact-side">
          <p>A job, a contract or something you want built. Write to me and tell me about it.</p>
          <a className="btn" href={whatsapp('Hi Jamal, I found you on your website. ')}>
            Message me on WhatsApp <MessageCircle size={19} />
          </a>
          <div className="email-line">
            <a id="email-address" href={'mailto:' + profile.email}>
              {profile.email}
            </a>
            <CopyEmail />
          </div>
          <nav aria-label="Elsewhere" className="socials">
            <Link href="/cv">
              My CV <ArrowRight size={16} />
            </Link>
            {Object.entries(profile.links).map(([label, url]) => (
              <a href={url} key={url}>
                {label} <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="wrap footnote">
        <span>
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </span>
        <span>
          <Link href="/work/portfolio">How this site is made</Link>
          <a href="#home">Back to top</a>
        </span>
      </div>
      <div className="wrap pile-area">
        <Pile stage={stage} />
      </div>
    </footer>
  )
}
