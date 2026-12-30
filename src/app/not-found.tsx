import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="wrap empty-page">
      <h1 className="display" data-in="press">
        Not here
      </h1>
      <p>This page doesn’t exist, or it has moved. The projects are all still in their place.</p>
      <div className="cta-row">
        <Link className="btn" href="/work">
          All projects <ArrowRight size={19} />
        </Link>
        <Link className="btn secondary" href="/">
          Front page
        </Link>
      </div>
    </section>
  )
}
