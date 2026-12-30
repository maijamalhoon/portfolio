import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Archive } from '@/components/Archive'
import { Underline } from '@/components/SectionTitle'
import './work.css'

export const metadata = {
  title: 'All projects',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'All projects — Jamal Yaqoob',
    description:
      'Explore software projects, prototypes and experiments across two GitHub accounts.',
    images: ['/opengraph-image.jpg'],
  },
  description:
    'Browse Jamal Yaqoob’s software projects, prototypes, experiments and engineering repositories by domain or technology.',
}

export default function WorkPage() {
  return (
    <section className="wrap work-page">
      <Link className="text-link trail" href="/#work">
        <ArrowLeft size={18} />
        Selected work
      </Link>
      <div className="archive">
        <h1>
          All{' '}
          <span className="marked">
            projects
            <Underline />
          </span>
          <span className="accent">.</span>
        </h1>
        <Archive />
      </div>
    </section>
  )
}
