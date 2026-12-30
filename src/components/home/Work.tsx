import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'

type Sheet = {
  slug: string
  text: string
  tags: string[]
  action?: { label: string; href: string }
  art: ReactNode
}

const wide = '(max-width: 900px) 92vw, 56vw'

function Phone({ src, width, height }: { src: string; width: number; height: number }) {
  return (
    <Image
      className="phone"
      src={src}
      width={width}
      height={height}
      alt=""
      sizes="(max-width: 900px) 32vw, 220px"
    />
  )
}

const sheets: Sheet[] = [
  {
    slug: 'paypulse',
    text: 'Attendance goes in, salaries come out. A company runs its whole month on it: leave, lates, loans, raises, payslips and the bank sheet. Employees open their own slip in a phone app I built beside it.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Preact'],
    action: { label: 'See the phone app', href: '/work/paypulse-staff' },
    art: (
      <>
        <Image
          className="window"
          src="/media/paypulse/dashboard.webp"
          width={1600}
          height={552}
          alt=""
          sizes={wide}
        />
        <Phone src="/media/paypulse-staff/home.webp" width={431} height={911} />
        <Phone src="/media/paypulse-staff/attendance.webp" width={448} height={949} />
      </>
    ),
  },
  {
    slug: 'shop-pro',
    text: 'A cash book a shopkeeper can use in a few taps, with proper double-entry accounts underneath. When the internet drops, entries wait on the device and go up later.',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'IndexedDB', 'ECharts'],
    action: { label: 'Open Shop Pro', href: 'https://shop-pro-launch.vercel.app/' },
    art: (
      <Image
        className="window"
        src="/media/shop-pro/overview.webp"
        width={2160}
        height={1350}
        alt=""
        sizes={wide}
      />
    ),
  },
  {
    slug: 'nexrush',
    text: 'A 3D racing game that runs in the browser. Six cars, four tracks, rivals that race back, and an engine sound made entirely from code.',
    tags: ['Babylon.js', 'WebGL', 'TypeScript', 'Web Audio', 'React'],
    action: { label: 'Play it', href: '/work/nexrush#game' },
    art: (
      <Image
        className="scene"
        src="/media/nexrush.webp"
        width={1774}
        height={887}
        alt=""
        sizes="100vw"
      />
    ),
  },
  {
    slug: 'hisaab',
    text: 'Who owes me, whom do I owe, and what is due next. A private money app for Android that keeps its records on the phone, encrypted.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'SQLite'],
    action: { label: 'Android releases', href: 'https://github.com/maijamalhoon/Hisaab/releases' },
    art: (
      <>
        <Phone src="/media/hisaab/people.png" width={840} height={1840} />
        <Phone src="/media/hisaab/home.png" width={840} height={1840} />
        <Phone src="/media/hisaab/home-dark.png" width={840} height={1840} />
      </>
    ),
  },
  {
    slug: 'yaqoob-enterprises',
    text: 'The website of my own print shop. Customers check the rates, work out the price of a job and send it on WhatsApp. Prices are changed once, in an admin page, and update everywhere.',
    tags: ['Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    action: { label: 'Visit the shop', href: 'https://yaqoob-enterprises.vercel.app/' },
    art: (
      <Image
        className="window"
        src="/media/yaqoob/home.webp"
        width={1430}
        height={813}
        alt=""
        sizes={wide}
      />
    ),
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
          Five to start with. The screens are real, with made-up people and amounts. The racing
          picture is concept art.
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
