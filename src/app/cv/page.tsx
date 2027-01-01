import Link from 'next/link'
import { ArrowLeft, Download } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { siteUrl } from '@/data/site'
import { languages } from '@/data/stack'
import './cv.css'

const description =
  'The CV of Jamal Yaqoob, accountant and full-stack developer in Karachi. One page, with a PDF to download.'

export const metadata = {
  title: 'CV',
  description,
  alternates: { canonical: '/cv' },
  openGraph: { title: 'CV of Jamal Yaqoob', description, images: ['/opengraph-image.jpg'] },
}

const chosen: [string, string][] = [
  [
    'paypulse',
    'Payroll for 200 employees, from attendance to payslips and the bank sheet, with a phone app where they open their own slip.',
  ],
  [
    'shop-pro',
    'A cash book for shops with a double-entry ledger underneath. Keeps working when the internet drops.',
  ],
  ['photopro', 'A Windows studio for ID photos. Removes the background offline.'],
  ['nexrush', 'A 3D racing game in the browser, with physics in fixed steps.'],
]

const skills = [
  [
    'Accounts',
    'Salary processing, commissions, bank reconciliation, journal entries, ledgers, cash handling, financial reports, POS, ERP and DMS, MS Office',
  ],
  ['Front end', 'React, Next.js, Tailwind CSS, Vite, design systems'],
  ['Back end', 'PostgreSQL, row-level security, Supabase, Node.js, SQLite'],
  ['Phone and desktop', 'Flutter, React Native, Python with Qt, OpenCV, ONNX Runtime'],
  ['Checks', 'Playwright, Vitest, GitHub Actions'],
  ['IT', 'IT support, troubleshooting, networking'],
]

const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default function CvPage() {
  return (
    <div className="cv-page">
      <div className="wrap cv-bar">
        <Link className="text-link" href="/#hire">
          <ArrowLeft size={18} /> Back
        </Link>
        <a className="btn" href="/jamal-yaqoob-cv.pdf" download="Jamal Yaqoob CV.pdf">
          Download CV (PDF) <Download size={18} />
        </a>
      </div>
      <article className="cv">
        <header>
          <h1>{profile.name}</h1>
          <p className="cv-role">{profile.role}</p>
          <address>
            <a href={'mailto:' + profile.email}>{profile.email}</a>
            <a href={'https://wa.me/' + profile.whatsapp}>+92 328 2685435</a>
            <a href={siteUrl.href}>{short(siteUrl.href)}</a>
            <a href={profile.links.GitHub}>{short(profile.links.GitHub)}</a>
            <a href={profile.links.LinkedIn}>{short(profile.links.LinkedIn)}</a>
            <span>{profile.location}</span>
          </address>
        </header>
        <div className="cv-columns">
          <div>
            <section>
              <h2>In short</h2>
              <p>
                Accountant at a Toyota dealership who builds software. Over two years in dealership
                accounts, from the cash counter to keeping the books. I take software from the first
                sketch to the database and test it before anyone else has to. AI agents write a good
                part of the code with me, to written rules, and I check the result.
              </p>
            </section>
            <section>
              <h2>Work</h2>
              {profile.jobs.map(({ role, place, dates, points }) => (
                <div className="cv-item" key={role + place}>
                  <h3>
                    {role}
                    <span>{dates}</span>
                  </h3>
                  <p className="cv-place">{place}</p>
                  <ul className="cv-points">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="cv-item">
                <h3>Owner</h3>
                <p className="cv-place">Yaqoob Enterprises, print shop in Karachi</p>
                <ul className="cv-points">
                  <li>
                    Built its website, <a href="https://yaqoobent.com/">yaqoobent.com</a>: rates, a
                    calculator and WhatsApp orders
                  </li>
                </ul>
              </div>
            </section>
            <section>
              <h2>Projects</h2>
              {chosen.map(([slug, text]) => {
                const { name, stack } = projects.find((project) => project.slug === slug)!
                return (
                  <div className="cv-item" key={slug}>
                    <h3>
                      <Link href={'/work/' + slug}>{name}</Link>
                      <span>{stack.slice(0, 4).join(', ')}</span>
                    </h3>
                    <p>{text}</p>
                  </div>
                )
              })}
              <p>
                {projects.length - chosen.length} more are at{' '}
                <Link href="/work">{short(siteUrl.href)}/work</Link>.
              </p>
            </section>
          </div>
          <div className="cv-side">
            <section>
              <h2>Education</h2>
              <p>
                <strong>{profile.education.what}</strong>
                <br />
                {profile.education.where}
                <br />
                {profile.education.dates}
              </p>
            </section>
            {skills.map(([title, list]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{list}</p>
              </section>
            ))}
            <section>
              <h2>Languages I code in</h2>
              <p>{languages.map(({ name }) => name).join(', ')}</p>
            </section>
            <section>
              <h2>Languages I speak</h2>
              <p>Urdu and English</p>
            </section>
          </div>
        </div>
      </article>
    </div>
  )
}
