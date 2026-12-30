import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { Portrait } from './Portrait'
import { LocalTime } from './LocalTime'
import { profile } from '@/data/profile'
import { Underline } from './SectionTitle'

function Wave() {
  return (
    <svg
      className="wave"
      viewBox="0 0 78 78"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform="rotate(-23 37 43)">
        <path
          d="M19 48 14 27Q13 22 17 21T23 24L27 37 25 15Q25 11 29 10T34 14L37 33 39 11Q40 6 44 7T48 13L47 33 53 18Q55 14 59 16T61 22L55 43C60 38 64 35 68 36Q73 38 69 43 62 50 59 59C51 78 24 78 19 48Z"
          fill="var(--paper)"
        />
        <path d="M55 43Q43 44 40 55m-15-9q1 9 7 13" />
      </g>
      <path
        stroke="var(--accent)"
        strokeWidth="3.6"
        d="m9 13 7 6M3 29l7 1M25 5l3 7m29 57 6 4m3-14 8 2"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="intro">
      <div className="hero-text">
        <div className="hello-meta">
          <a className="availability" href="#contact">
            <span />
            Available for work
          </a>
          <span className="location">
            <MapPin size={16} aria-hidden="true" />
            {profile.location}
            <LocalTime />
          </span>
        </div>
        <h1 id="intro">
          Hey, I’m <Wave />
          <br />
          <span>
            Jamal{' '}
            <span className="marked">
              Yaqoob
              <Underline />
            </span>
            <span className="accent">.</span>
          </span>
        </h1>
        <p>
          <strong>Full-stack developer</strong> {profile.intro}
        </p>
        <div className="cta-row">
          <a className="btn primary" href="#work">
            Explore my work <ArrowDown size={19} />
          </a>
          <a className="btn secondary" href="#about">
            More about me <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
      <Portrait />
    </section>
  )
}
