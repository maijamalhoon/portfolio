import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import { PhotoPrint, PulseDiagram } from './Diagrams'
import { WorkSelection } from './WorkSelection'
import './gallery.css'

const artworkSizes =
  '(max-width: 640px) 90vw, (max-width: 960px) 44vw, (max-width: 1535px) 29vw, 425px'

const covers = [
  {
    slug: 'shop-pro',
    label: 'Small business accounting',
    image: (
      <Image
        className="shop-screen"
        src="/media/shop-pro/overview.webp"
        alt=""
        width={2160}
        height={1350}
        sizes={artworkSizes}
        quality={90}
      />
    ),
  },
  {
    slug: 'hisaab',
    label: 'Personal finance for Android',
    image: (
      <div className="phones">
        {['home', 'home-dark'].map((name) => (
          <Image
            key={name}
            width={840}
            height={1840}
            src={'/media/hisaab/' + name + '.png'}
            sizes="(max-width: 640px) 36vw, (max-width: 960px) 18vw, 165px"
            alt=""
          />
        ))}
      </div>
    ),
  },
  {
    slug: 'nexrush',
    label: '3D arcade racing game',
    image: (
      <Image
        className="race-image"
        src="/media/nexrush.webp"
        width={1774}
        height={887}
        sizes={artworkSizes}
        quality={85}
        alt=""
      />
    ),
  },
  { slug: 'paypulse', label: 'Payroll & attendance', image: <PulseDiagram /> },
  {
    slug: 'jalvoro',
    label: 'Financial planning platform',
    image: (
      <Image className="jal-screen" src="/media/jalvoro.svg" width={1600} height={720} alt="" />
    ),
  },
  {
    slug: 'photopro',
    label: 'Offline ID photo studio',
    image: (
      <div className="print-stack">
        <PhotoPrint />
        <PhotoPrint />
      </div>
    ),
  },
]

export function Gallery() {
  return (
    <section id="work" className="wrap section gallery">
      <WorkSelection>
        {covers.map(({ slug, label, image }) => {
          const project = projects.find((p) => p.slug === slug)!
          return (
            <Link key={slug} href={'/work/' + slug} className={'cover cover-' + slug}>
              <div className="cover-image" aria-hidden="true">
                {image}
              </div>
              <div className="cover-heading">
                <h3>{project.name}</h3>
                <p>{label}</p>
              </div>
              <span className="cover-stack">{project.stack.slice(0, 3).join(' · ')}</span>
              <ArrowUpRight className="project-arrow" aria-hidden="true" />
            </Link>
          )
        })}
      </WorkSelection>
      <div className="gallery-tail">
        <Link href="/work" className="btn secondary">
          Browse all {projects.length} projects <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  )
}
