import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HisaabArt } from '@/components/art/Hisaab'
import { NexrushArt } from '@/components/art/Nexrush'
import { PayPulseArt } from '@/components/art/PayPulse'
import { ShopProArt } from '@/components/art/ShopPro'
import { YaqoobArt } from '@/components/art/Yaqoob'
import { projects } from '@/data/projects'

type Sheet = {
  slug: string
  text: string
  tags: string[]
  action?: { label: string; href: string }
  art: ReactNode
}

const sheets: Sheet[] = [
  {
    slug: 'paypulse',
    text: 'Attendance goes in, salaries come out. A company runs its whole month on it: leave, lates, loans, raises, payslips and the bank sheet. Employees open their own slip in a phone app I built beside it.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Preact'],
    action: { label: 'See the phone app', href: '/work/paypulse-staff' },
    art: <PayPulseArt />,
  },
  {
    slug: 'shop-pro',
    text: 'A cash book a shopkeeper can use in a few taps, with proper double-entry accounts underneath. When the internet drops, entries wait on the device and go up later.',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'IndexedDB', 'ECharts'],
    action: { label: 'Open Shop Pro', href: 'https://shop-pro-launch.vercel.app/' },
    art: <ShopProArt />,
  },
  {
    slug: 'nexrush',
    text: 'A 3D racing game that runs in the browser. Six cars, four tracks, rivals that race back, and an engine sound made entirely from code.',
    tags: ['Babylon.js', 'WebGL', 'TypeScript', 'Web Audio', 'React'],
    action: { label: 'Play it', href: '/work/nexrush#game' },
    art: <NexrushArt />,
  },
  {
    slug: 'hisaab',
    text: 'Who owes me, whom do I owe, and what is due next. A private money app for Android that keeps its records on the phone, encrypted.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'SQLite'],
    action: { label: 'Android releases', href: 'https://github.com/maijamalhoon/Hisaab/releases' },
    art: <HisaabArt />,
  },
  {
    slug: 'yaqoob-enterprises',
    text: 'The website of my own print shop. Customers check the rates, work out the price of a job and send it on WhatsApp. Prices are changed once, in an admin page, and update everywhere.',
    tags: ['Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    action: { label: 'Visit the shop', href: 'https://yaqoob-enterprises.vercel.app/' },
    art: <YaqoobArt />,
  },
]

export function Work() {
  const others = projects.filter(({ slug }) => !sheets.some((sheet) => sheet.slug === slug))
  return (
    <section id="work">
      <div className="wrap work-head">
        <h2 className="display" data-in="press">
          Work
        </h2>
        <p data-in="rise">
          Five to start with. Open one to see its real screens and how it is built.
        </p>
      </div>
      <ol className="sheets">
        {sheets.map(({ slug, text, tags, action, art }, i) => {
          const { name } = projects.find((project) => project.slug === slug)!
          return (
            <li key={slug} className={'sheet sheet-' + slug} style={{ '--i': i } as object}>
              <div className="sheet-text">
                <h3>{name}</h3>
                <p>{text}</p>
                <ul className="tags" aria-label="Built with">
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="cta-row">
                  <Link className="btn" href={'/work/' + slug}>
                    How it works <span className="sr-only">: {name}</span>
                    <ArrowRight size={18} />
                  </Link>
                  {action && (
                    <Link className="text-link" href={action.href}>
                      {action.label} <ArrowUpRight size={18} />
                    </Link>
                  )}
                </div>
              </div>
              <div className="sheet-art" aria-hidden="true">
                {art}
              </div>
            </li>
          )
        })}
      </ol>
      <div className="wrap others">
        <h3 className="display" data-in="press">
          And {others.length} more
        </h3>
        <ul>
          {others.map(({ slug, name, category }) => (
            <li key={slug} data-in="rise">
              <Link href={'/work/' + slug}>
                {name}
                <span>{category}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="btn secondary" href="/work">
          Search all {projects.length} projects <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}
