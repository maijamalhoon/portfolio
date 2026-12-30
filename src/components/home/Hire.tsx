'use client'

import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import Link from 'next/link'
import { useId, useState, type FormEvent } from 'react'
import { profile } from '@/data/profile'

const paths = ['I’m hiring', 'I have a contract', 'I need something built'] as const
const kinds = [
  'A website',
  'A business system',
  'A phone app',
  'A desktop app',
  'A game',
  'Not sure yet',
]

const mail = (subject: string, body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`

function Brief() {
  const [kind, setKind] = useState(kinds[0])
  const id = useId()
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const what = String(data.get('what') ?? '').trim()
    const when = String(data.get('when') ?? '').trim()
    location.href = mail(
      kind === 'Not sure yet' ? 'I have an idea' : kind + ', from your website',
      `${what}${when ? `\n\nNeeded by: ${when}` : ''}\n`,
    )
  }
  return (
    <form onSubmit={send} className="brief">
      <fieldset>
        <legend>What is it?</legend>
        <div className="choices">
          {kinds.map((item) => (
            <label key={item}>
              <input
                type="radio"
                name="kind"
                value={item}
                checked={item === kind}
                onChange={() => setKind(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor={id + 'what'}>What should it do?</label>
      <textarea
        id={id + 'what'}
        name="what"
        rows={3}
        required
        placeholder="Track stock in two shops and print a bill"
      />
      <label htmlFor={id + 'when'}>When do you need it?</label>
      <input id={id + 'when'} name="when" placeholder="By the end of March, or no rush" />
      <div className="cta-row">
        <button className="btn">
          Write the email <Mail size={18} />
        </button>
        <p>Opens your own mail app with this filled in. Nothing is sent from here.</p>
      </div>
    </form>
  )
}

export function Hire() {
  const [path, setPath] = useState(0)
  const id = useId()
  return (
    <section id="hire" className="wrap hire">
      <h2 className="display" data-in="press">
        What brings you here?
      </h2>
      <div className="path-tabs" role="group" aria-label="Choose what fits you">
        {paths.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === path}
            aria-controls={id}
            onClick={() => setPath(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={id} className="path" key={path}>
        {path === 0 && (
          <>
            <p className="path-lead">
              You get a full-stack developer who already knows what a trial balance is.
            </p>
            <ul className="facts">
              <li>
                <strong>Front end</strong>React, Next.js, TypeScript, Tailwind CSS, design systems,
                accessibility checks
              </li>
              <li>
                <strong>Back end</strong>PostgreSQL, access rules, Supabase, Node.js, offline sync,
                automated tests
              </li>
              <li>
                <strong>Beyond the web</strong>Flutter, React Native, Kotlin, Python desktop apps,
                3D with Babylon.js
              </li>
              <li>
                <strong>Where</strong>Karachi, Pakistan (UTC+5)
              </li>
            </ul>
            <div className="cta-row">
              <a className="btn" href={mail('Job opportunity')}>
                Email about a role <Mail size={18} />
              </a>
              <Link className="text-link" href="/cv">
                Read or print my CV <ArrowRight size={18} />
              </Link>
              <a className="text-link" href={profile.links.LinkedIn}>
                LinkedIn <ArrowUpRight size={18} />
              </a>
              <a className="text-link" href={profile.links.GitHub}>
                GitHub <ArrowUpRight size={18} />
              </a>
            </div>
          </>
        )}
        {path === 1 && (
          <>
            <p className="path-lead">Payroll, accounts, stock, approvals. This is how we’d work.</p>
            <ol className="facts">
              <li>
                <strong>We agree on it in writing</strong>What it has to do, what it doesn’t, and
                how we’ll both know it’s finished.
              </li>
              <li>
                <strong>You try it while I build</strong>A working copy with made-up data, on your
                own phone and computer.
              </li>
              <li>
                <strong>It goes live when you say so</strong>Your real records stay untouched until
                then.
              </li>
            </ol>
            <div className="cta-row">
              <a className="btn" href={mail('Contract work')}>
                Email about a contract <Mail size={18} />
              </a>
              <Link className="text-link" href="/work/paypulse">
                See PayPulse <ArrowUpRight size={18} />
              </Link>
            </div>
          </>
        )}
        {path === 2 && <Brief />}
      </div>
    </section>
  )
}
