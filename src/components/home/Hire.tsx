'use client'

import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useId, useState, type FormEvent } from 'react'
import { mail, whatsapp } from '@/data/contact'
import { profile } from '@/data/profile'

const paths = ['I need something built', 'I’m hiring'] as const
const kinds = [
  'A website',
  'A business system',
  'A phone app',
  'A desktop app',
  'A game',
  'Not sure yet',
]

type Idea = { kind: string; what: string; when: string }

function Brief({ idea, change }: { idea: Idea; change: (part: Partial<Idea>) => void }) {
  const [mailed, setMailed] = useState(false)
  const id = useId()
  const { kind, what, when } = idea
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { submitter } = event.nativeEvent as SubmitEvent
    const unsure = kind === 'Not sure yet'
    const lines = [what.trim(), when.trim() && 'Needed by: ' + when.trim()].filter(Boolean)
    if (submitter?.getAttribute('value') === 'email') {
      location.href = mail(
        unsure ? 'I have an idea' : kind + ', from your website',
        lines.join('\n\n') + '\n',
      )
      setMailed(true)
      return
    }
    const hello = unsure
      ? 'Hi Jamal, I have an idea I want built.'
      : `Hi Jamal, I need ${kind[0].toLowerCase() + kind.slice(1)}.`
    window.open(whatsapp([hello, ...lines].join('\n\n')), '_blank', 'noopener')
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
                onChange={() => change({ kind: item })}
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
        value={what}
        onChange={(event) => change({ what: event.target.value })}
        placeholder="Track stock in two shops and print a bill"
      />
      <label htmlFor={id + 'when'}>When do you need it?</label>
      <input
        id={id + 'when'}
        name="when"
        value={when}
        onChange={(event) => change({ when: event.target.value })}
        placeholder="By the end of March, or no rush"
      />
      <div className="cta-row">
        <button className="btn" value="whatsapp">
          Send on WhatsApp <MessageCircle size={19} />
        </button>
        <button className="btn secondary" value="email">
          Email it instead <Mail size={18} />
        </button>
      </div>
      <p className="brief-note" role="status">
        {mailed
          ? `Your mail app should be open now. If nothing happened, send it on WhatsApp or write to ${profile.email}.`
          : 'It opens with your words filled in, and you press send.'}
      </p>
    </form>
  )
}

export function Hire() {
  const [path, setPath] = useState(0)
  // Kept here, so that looking at another answer does not throw the words away.
  const [idea, setIdea] = useState<Idea>({ kind: kinds[0], what: '', when: '' })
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
            <p className="path-lead">It’s free right now. Tell me what you need.</p>
            <div className="build">
              <Brief idea={idea} change={(part) => setIdea((now) => ({ ...now, ...part }))} />
              <div>
                <h3>How we’d work</h3>
                <ol className="facts">
                  <li>
                    <strong>We agree on it in writing</strong>What it has to do, what it doesn’t,
                    and how we’ll both know it’s finished.
                  </li>
                  <li>
                    <strong>You try it while I build</strong>A working copy with made-up data, on
                    your own phone and computer.
                  </li>
                  <li>
                    <strong>It goes live when you say so</strong>Your real records stay untouched
                    until then.
                  </li>
                </ol>
              </div>
            </div>
          </>
        )}
        {path === 1 && (
          <>
            <p className="path-lead">
              You get an accountant who can build the software too, or a full-stack developer who
              knows what a trial balance is.
            </p>
            <ul className="facts">
              <li>
                <strong>Accounts</strong>Salaries, commissions, bank reconciliation, ledgers,
                journal vouchers, ERP and DMS
              </li>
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
                <strong>IT support</strong>Office computers, networks and whatever stopped working
                this morning
              </li>
              <li>
                <strong>Where</strong>Karachi, Pakistan (UTC+5)
              </li>
            </ul>
            <div className="cta-row">
              <a className="btn" href={mail('Job opportunity')}>
                Email about a role <Mail size={18} />
              </a>
              <a
                className="btn secondary"
                href={whatsapp('Hi Jamal, I’m hiring and want to talk about a role. ')}
              >
                WhatsApp <MessageCircle size={19} />
              </a>
              <Link className="text-link" href="/cv">
                See my CV <ArrowRight size={18} />
              </Link>
              <a className="text-link" href={profile.links.LinkedIn}>
                LinkedIn <ArrowUpRight size={18} />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
