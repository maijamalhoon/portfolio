import { ArrowDown, ArrowRight, Mail } from 'lucide-react'
import Link from 'next/link'
import { profile } from '@/data/profile'
import { LocalTime } from '../LocalTime'
import { Face } from './Face'
import { Name } from './Name'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <h1 id="intro">
        <Name />
      </h1>
      <div className="hero-stage">
        <div className="hero-copy">
          <p className="hero-line">I’m an accountant who builds software.</p>
          <p>
            Payroll for a whole company, books for small shops, a money app for Android and a 3D
            racing game.
          </p>
        </div>
        <div className="hero-side">
          <div className="cta-row">
            <a className="btn" href="#work">
              See the work <ArrowDown size={19} />
            </a>
            <a className="btn secondary" href={'mailto:' + profile.email}>
              Email me <Mail size={18} />
            </a>
            <Link className="text-link" href="/cv">
              Read my CV <ArrowRight size={18} />
            </Link>
          </div>
          <p className="hero-place">
            <a href="#hire">Available for work</a>
            <span>
              {profile.location}
              <LocalTime />
            </span>
          </p>
        </div>
        <Face />
      </div>
    </section>
  )
}
