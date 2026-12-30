'use client'

import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { profile, inquiries, navigation } from '@/data/profile'
import { Signature } from './SectionTitle'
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
  return (
    <footer id="contact">
      <div className="wrap">
        <section className="contact-top" aria-labelledby="contact-heading">
          <div>
            <h2 id="contact-heading">
              Let’s talk<span className="accent">.</span>
            </h2>
            <p>Have a role, a project, or a question in mind?</p>
            <div className="email-line">
              <a id="email-address" href={'mailto:' + profile.email}>
                {profile.email}
              </a>
              <CopyEmail />
            </div>
          </div>
          <div className="inquiry">
            {Object.entries(inquiries).map(([key, subject]) => (
              <a
                href={'mailto:' + profile.email + '?subject=' + encodeURIComponent(subject)}
                key={key}
              >
                {key} <ArrowUpRight size={21} />
              </a>
            ))}
          </div>
        </section>
        <div className="footer-links">
          <div>
            <Link href="/#home" className="brand" aria-label="Jamal Yaqoob home">
              <Signature />
            </Link>
            <p>{profile.motto}</p>
          </div>
          <nav aria-label="Footer">
            {navigation.slice(1).map(([id, title]) => (
              <Link key={id} href={'/#' + id}>
                {title}
              </Link>
            ))}
            <Link href="/work">All projects</Link>
          </nav>
          <div className="socials">
            {Object.entries(profile.links).map(([label, url]) => (
              <a href={url} key={url}>
                {label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
        <div className="spread footnote">
          <span>
            © {new Date().getFullYear()} {profile.name} · Karachi, Pakistan
          </span>
          <a className="text-link" href="#home">
            Back to top <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
