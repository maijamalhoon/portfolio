import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="wrap empty-page">
      <h1>
        Page missing<span className="accent">.</span>
      </h1>
      <p>That page isn’t here. You can find all my projects in the archive.</p>
      <Link className="btn" href="/work">
        All projects <ArrowRight size={19} />
      </Link>
    </section>
  )
}
