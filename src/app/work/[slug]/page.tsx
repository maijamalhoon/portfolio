import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, LockKeyhole, Mail, MessageCircle } from 'lucide-react'
import { NexrushArt } from '@/components/art/Nexrush'
import { Demo } from '@/components/Demo'
import { Game } from '@/components/Game'
import { Icon } from '@/components/pile/Icon'
import { TypingChallenge } from '@/components/Playground'
import { Screens } from '@/components/Screens'
import { cases } from '@/data/cases'
import { mail, whatsapp } from '@/data/contact'
import { demos } from '@/data/demos'
import { presentations } from '@/data/previews'
import { projects, thisSite, type Project } from '@/data/projects'
import { depth, toolHref, tools } from '@/data/stack'
import '@/components/pile/pile.css'
import './case.css'

type Props = { params: Promise<{ slug: string }> }

const pages = [...projects, thisSite]

export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = pages.find((p) => p.slug === slug)
  if (!p) return {}
  return {
    title: p.name,
    alternates: { canonical: '/work/' + p.slug },
    description: p.overview,
    openGraph: {
      title: p.name + ', by Jamal Yaqoob',
      description: p.overview,
      type: 'article',
      images: [
        {
          url: '/opengraph-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Jamal Yaqoob, accountant and full-stack developer',
        },
      ],
    },
  }
}

/** The width of a word in the headline font, in ems and slightly on the safe side. */
const breadth = (text: string) =>
  [...text].reduce(
    (sum, letter) => sum + (letter === ' ' ? 0.32 : /[A-Z0-9&mw]/.test(letter) ? 0.84 : 0.69),
    0,
  )

/** How many lines the words take in a line this wide. */
function rows(name: string, room: number) {
  let count = 1
  let used = 0
  for (const width of name.split(' ').map(breadth)) {
    if (used && used + 0.32 + width > room) {
      count++
      used = 0
    }
    used += (used && 0.32) + width
  }
  return count
}

function fit(name: string) {
  const whole = breadth(name)
  const word = Math.max(...name.split(' ').map(breadth))
  const line = whole < 14 ? whole : Math.max(word, whole / 2 + 1.5)
  return {
    '--line': line,
    '--word': word,
    '--rows': rows(name, line + 0.01),
    '--phone-rows': rows(name, Math.max(word + 0.01, 100 / 24)),
  } as object
}

function Actions({ project: p }: { project: Project }) {
  return (
    <div className="cta-row">
      {p.live && (
        <a className="btn" href={p.live}>
          Open it <ArrowUpRight size={18} />
        </a>
      )}
      {p.download && (
        <a className="btn" href={p.download}>
          Android releases <ArrowUpRight size={18} />
        </a>
      )}
      {p.repo ? (
        <a className={'btn' + (p.live || p.download ? ' secondary' : '')} href={p.repo}>
          Read the code <ArrowUpRight size={18} />
        </a>
      ) : (
        p.kind !== 'concept' && (
          <span className="private">
            <LockKeyhole size={17} />
            The code is private
          </span>
        )
      )}
    </div>
  )
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow">
      {steps.map((step, i) => (
        <li key={step} data-in="flow" style={{ '--i': i } as object}>
          {step}
        </li>
      ))}
    </ol>
  )
}

/** The stack as blocks. Names that other projects share lead to those projects. */
function Blocks({ project }: { project: Project }) {
  const names = [
    ...project.stack,
    ...(project.kind === 'concept' ? [] : tools)
      .filter(({ name, slugs }) => {
        const known = project.stack.some((item) => item.includes(name) || name.includes(item))
        return slugs.includes(project.slug) && !known
      })
      .map(({ name }) => name),
  ]
  return (
    <ul className="blocks">
      {names.map((name) => {
        const tool = tools.find((tool) => tool.name === name || name.endsWith(' ' + tool.name))
        const look = {
          className: 'block block-pill',
          'data-tone': tool?.tone ?? 'white',
        }
        return (
          <li key={name}>
            {tool && tool.slugs.length > 1 ? (
              <Link {...look} href={toolHref(tool)}>
                <Icon glyph={tool.glyph} />
                {name}
              </Link>
            ) : (
              <span {...look}>
                {tool && <Icon glyph={tool.glyph} />}
                {name}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = pages.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const p = pages[index]
  const next = projects[index + 1] ?? projects[0]
  const { tint, flow } = cases[slug]
  const concept = p.kind === 'concept'
  const gallery = presentations[slug]
  const hard = depth.filter((item) => item.slug === slug)
  const hasDemo = demos.includes(slug)
  const lead = gallery
    ? 'gallery'
    : slug === 'nexrush'
      ? 'race'
      : slug === 'typenow'
        ? 'typing'
        : hasDemo
          ? 'demo'
          : 'flow'
  return (
    <article className="case">
      <header className="wrap case-head">
        <Link href="/work" className="trail text-link">
          <ArrowLeft size={18} /> All projects
        </Link>
        <h1 className="display" data-in="press" style={fit(p.name)}>
          {p.name}
        </h1>
        <div className="case-intro">
          <p>{p.overview}</p>
          <div>
            <Actions project={p} />
            <dl>
              <div>
                <dt>Where it stands</dt>
                <dd>{p.status}</dd>
              </div>
              <div>
                <dt>Made for</dt>
                <dd>{p.audience}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      {lead === 'race' ? (
        <div className="case-race">
          <Game art={<NexrushArt />} />
        </div>
      ) : (
        <div className={`case-sheet tint-${tint} lead-${lead}`}>
          {lead === 'gallery' && <Screens gallery={gallery} />}
          {lead === 'typing' && <TypingChallenge />}
          {lead === 'demo' && <Demo slug={slug} />}
          {lead === 'flow' && <Flow steps={flow} />}
        </div>
      )}

      <section className="wrap case-problem">
        <h2 className="display" data-in="press">
          The problem
        </h2>
        <p data-in="rise">{p.problem}</p>
      </section>

      {hasDemo && lead !== 'demo' && (
        <div className={`case-sheet tint-${tint}`}>
          <Demo slug={slug} />
        </div>
      )}

      <section className="wrap case-how">
        <h2 className="display" data-in="press">
          {concept ? 'The plan' : 'How it works'}
        </h2>
        {lead !== 'flow' && <Flow steps={flow} />}
        <div className="case-columns">
          <p data-in="rise">{p.architecture}</p>
          <ul data-in="rise">
            {p.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {hard.length > 0 && (
        <section className="field-ink">
          <div className="wrap case-hard">
            <h2 className="display" data-in="press">
              {hard.length > 1 ? 'The hard parts' : 'The hard part'}
            </h2>
            <ul>
              {hard.map(({ what, how }) => (
                <li key={what} data-in="rise">
                  <h3>{what}</h3>
                  <p>{how}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="wrap case-made">
        <h2 className="display" data-in="press">
          {concept ? 'Would be built with' : 'Built with'}
        </h2>
        <Blocks project={p} />
        {(p.planned || p.note) && (
          <div className="case-notes" data-in="rise">
            {p.planned && (
              <p>
                <strong>Next up.</strong> {p.planned}
              </p>
            )}
            {p.note && (
              <p>
                <strong>Good to know.</strong> {p.note}
              </p>
            )}
          </div>
        )}
      </section>

      {(p.kind === 'product' || p.kind === 'prototype') && (
        <section className="wrap case-ask">
          <h2 className="display" data-in="press">
            Need something like this?
          </h2>
          <div data-in="rise">
            <p>Tell me what you have in mind. A few lines are enough.</p>
            <div className="cta-row">
              <a
                className="btn"
                href={whatsapp(
                  `Hi Jamal, I saw ${p.name} on your website and need something like it. `,
                )}
              >
                Ask on WhatsApp <MessageCircle size={19} />
              </a>
              <a className="text-link" href={mail(`Something like ${p.name}`)}>
                Write an email <Mail size={18} />
              </a>
            </div>
          </div>
        </section>
      )}

      <Link
        className={`case-sheet case-next tint-${cases[next.slug].tint}`}
        href={'/work/' + next.slug}
      >
        <span>Next project</span>
        <strong style={fit(next.name)}>{next.name}</strong>
        <span>{next.tagline}</span>
      </Link>
    </article>
  )
}
