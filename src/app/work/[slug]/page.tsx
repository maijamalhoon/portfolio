import { Ledger } from '@/components/Ledger'
import '../work.css'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Gamepad2, LockKeyhole } from 'lucide-react'
import dynamic from 'next/dynamic'
import { projects, type Project } from '@/data/projects'
import { presentations } from '@/data/previews'
import { Burst } from '@/components/SectionTitle'
import { Screens } from '@/components/Screens'
import './case.css'

const RaceStart = dynamic(() => import('@/components/RaceStart'))
const Workflow = dynamic(() => import('@/components/Workflow').then((mod) => mod.Workflow))

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = projects.find((p) => p.slug === slug)
  if (!p) return {}
  return {
    title: p.name,
    alternates: { canonical: '/work/' + p.slug },
    description: p.overview,
    openGraph: {
      title: p.name + ' — Jamal Yaqoob',
      description: p.overview,
      type: 'article',
      images: [
        {
          url: '/opengraph-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Jamal Yaqoob, independent developer and digital product builder',
        },
      ],
    },
  }
}

function Actions({ project: p }: { project: Project }) {
  return (
    <div className="cta-row">
      {p.live && (
        <a className="btn" href={p.live}>
          Open live app <ArrowUpRight size={18} />
        </a>
      )}
      {p.download && (
        <a className="btn" href={p.download}>
          Android releases <ArrowUpRight size={18} />
        </a>
      )}
      {p.slug === 'typenow' && (
        <Link className="btn" href="/#playground">
          Try the typing challenge <Gamepad2 size={18} />
        </Link>
      )}
      {p.repo ? (
        <a className="btn secondary" href={p.repo}>
          View repository <ArrowUpRight size={18} />
        </a>
      ) : (
        <span className="private">
          <LockKeyhole size={16} />
          Private repository
        </span>
      )}
    </div>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const concept = p.kind === 'concept'
  const gallery = presentations[slug]
  return (
    <article className={'wrap case case-' + slug}>
      <Link href="/work" className="trail text-link">
        <ArrowLeft size={18} /> All projects
      </Link>
      <div className="case-head">
        <div>
          <div className="eyebrow">{p.category}</div>
          <h1 className={p.name.length > 19 ? 'long-title' : ''}>
            {p.name}
            <span className="accent">.</span>
          </h1>
          <p>{p.overview}</p>
          <Actions project={p} />
        </div>
        <dl>
          <dt>Status</dt>
          <dd>{p.status}</dd>
          <dt>Built for</dt>
          <dd>{p.audience}</dd>
        </dl>
      </div>
      {gallery && <Screens gallery={gallery} />}
      {slug === 'shop-pro' && <Ledger />}
      {(slug === 'paypulse' || slug === 'photopro') && <Workflow print={slug === 'photopro'} />}
      {slug === 'nexrush' && <RaceStart />}
      <div className="case-notes">
        <section>
          <h2>The problem</h2>
          <p>{p.problem}</p>
          <h2>
            {concept
              ? 'Proposed architecture'
              : p.kind === 'profile'
                ? 'How it works'
                : 'Implementation'}
          </h2>
          <p>{p.architecture}</p>
          {p.planned && (
            <>
              <h2>What’s next</h2>
              <p>{p.planned}</p>
            </>
          )}
        </section>
        <section>
          <h2>{concept ? 'Proposed features' : p.kind === 'product' ? 'Key features' : 'Scope'}</h2>
          <ul>
            {p.features.map((item) => (
              <li key={item}>
                <Burst />
                {item}
              </li>
            ))}
          </ul>
          <h2>{concept ? 'Planned stack' : 'Tools & technologies'}</h2>
          <p className="stack">{p.stack.join(' · ')}</p>
        </section>
      </div>
      {p.note && <aside>{p.note}</aside>}
      <Link className="next-project" href={'/work/' + next.slug}>
        <span>Next project</span>
        <div className="spread">
          {next.name} <ArrowRight />
        </div>
      </Link>
    </article>
  )
}
