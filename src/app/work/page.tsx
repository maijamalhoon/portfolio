import { Archive } from '@/components/Archive'
import { projects } from '@/data/projects'
import './work.css'

const description =
  'Every project by Jamal Yaqoob, from live business systems to prototypes and one idea. Search by name, tool or category.'

export const metadata = {
  title: 'All projects',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'All projects by Jamal Yaqoob',
    description,
    images: ['/opengraph-image.jpg'],
  },
  description,
}

export default function WorkPage() {
  return (
    <section className="wrap work-page">
      <h1 className="display" data-in="press">
        <span>All</span> <span>projects</span>
      </h1>
      <p className="work-intro">
        All {projects.length} of them: the ones people use every day, the experiments, and one that
        is still only an idea.
      </p>
      <Archive />
    </section>
  )
}
