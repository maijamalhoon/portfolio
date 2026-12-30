import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PrintButton } from '@/components/PrintButton'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { siteUrl } from '@/data/site'
import { languages } from '@/data/stack'
import './cv.css'

const description =
  'The CV of Jamal Yaqoob, accountant and full-stack developer in Karachi. One page, ready to print or save as a PDF.'

export const metadata = {
  title: 'CV',
  description,
  alternates: { canonical: '/cv' },
  openGraph: { title: 'CV of Jamal Yaqoob', description, images: ['/opengraph-image.jpg'] },
}

const chosen: [string, string][] = [
  [
    'paypulse',
    'A company runs its payroll on it: attendance, leave, loans, raises, approvals, payslips and the bank sheet.',
  ],
  [
    'paypulse-staff',
    'The phone app beside it. Employees open their own slip, attendance and loan. It can only read, never change.',
  ],
  [
    'shop-pro',
    'A cash book for shops with a double-entry ledger underneath. Entries wait on the device when the internet drops.',
  ],
  [
    'photopro',
    'A Windows studio for ID photos. It finds the face, removes the background and lays out the print, all offline.',
  ],
  [
    'nexrush',
    'A 3D racing game in the browser, with physics in fixed steps and an engine sound made from code.',
  ],
  ['hisaab', 'A private money tracker for Android, with encrypted storage and backups.'],
]

const skills = [
  ['Front end', 'React, Next.js, Tailwind CSS, Vite, design systems, accessibility checks'],
  ['Back end', 'PostgreSQL, row-level security, Supabase, Node.js, Express, SQLite'],
  ['Phone and desktop', 'Flutter, React Native, Expo, Kotlin Multiplatform, Python with Qt'],
  ['Graphics and AI', 'Babylon.js, WebGL, Web Audio, ECharts, OpenCV, ONNX Runtime'],
  ['Checks', 'Playwright, Vitest, GitHub Actions'],
]

const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default function CvPage() {
  return (
    <div className="cv-page">
      <div className="wrap cv-bar">
        <Link className="text-link" href="/#hire">
          <ArrowLeft size={18} /> Back
        </Link>
        <PrintButton />
      </div>
      <article className="cv">
        <header>
          <h1>{profile.name}</h1>
          <p className="cv-role">{profile.role}</p>
          <address>
            <a href={'mailto:' + profile.email}>{profile.email}</a>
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
                I keep accounts for a living and build the software I wish offices and shops had. I
                take a project from the first sketch to the database, and I test it before anyone
                else has to. AI agents write a good part of the code with me. They work to written
                rules, one small change at a time, and I check the result.
              </p>
            </section>
            <section>
              <h2>Work</h2>
              {profile.work.map((job) => (
                <div className="cv-item" key={job.role}>
                  <h3>
                    {job.role}
                    <span>{job.place}</span>
                  </h3>
                  <p>{job.description}</p>
                </div>
              ))}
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
              <h2>Languages I code in</h2>
              <ul>
                {languages.map(({ name, slugs }) => (
                  <li key={name}>
                    {name}
                    <span>
                      {slugs.length} {slugs.length === 1 ? 'project' : 'projects'}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            {skills.map(([title, list]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{list}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}
