import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Mail, Plus } from 'lucide-react'
import { profile, skills, services } from '@/data/profile'
import { projects } from '@/data/projects'
import { SectionTitle } from './SectionTitle'
import './about.css'

export function About() {
  return (
    <>
      <section id="about" className="wrap section">
        <div className="bio">
          <figure className="polaroid">
            <Image
              src={profile.photo}
              width={460}
              height={460}
              sizes="(max-width: 760px) 68vw, 350px"
              quality={90}
              alt="Jamal Bin Yaqoob"
            />
            <figcaption>
              {profile.nickname} <span>·</span> {profile.location}
            </figcaption>
          </figure>
          <div className="bio-text">
            <SectionTitle>About me</SectionTitle>
            <p>
              I’m {profile.fullName}. Most people call me {profile.nickname}. I build the tools I
              wish I had at the cash desk and in the print shop.
            </p>
            <p>
              Say a customer buys on credit and pays half the bill a week later. The cashier needs
              to see what’s still owed. The bookkeeper needs to know the sale was counted just once.
              That’s the kind of problem I like to follow from the counter to the database.
            </p>
            <Link className="text-link" href="/work/shop-pro#payment">
              Try a partial payment in Shop Pro <ArrowUpRight size={18} />
            </Link>
            <blockquote>“{profile.philosophy}”</blockquote>
            <div className="cta-row">
              <a className="btn" href={'mailto:' + profile.email + '?subject=Job%20opportunity'}>
                Hire me <Mail size={18} />
              </a>
              {(['LinkedIn', 'GitHub'] as const).map((label) => (
                <a key={label} className="text-link" href={profile.links[label]}>
                  {label}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="background">
          <section id="experience">
            <h2>Experience</h2>
            {profile.work.map((job) => (
              <article key={job.role}>
                <h3>{job.role}</h3>
                <div>{job.place}</div>
                <p>{job.description}</p>
              </article>
            ))}
          </section>
          <section id="skills">
            <h2>Technical skills</h2>
            {skills.map(({ label, skills: tools, project }, i) => (
              <details key={label} name="skill" open={i === 0}>
                <summary>
                  {label}
                  <Plus size={20} />
                </summary>
                <p>{tools}</p>
                <Link className="text-link" href={'/work/' + project}>
                  See {projects.find((p) => p.slug === project)?.name} <ArrowUpRight size={17} />
                </Link>
              </details>
            ))}
          </section>
        </div>
      </section>
      <section id="services" className="wrap section">
        <div className="section-head">
          <SectionTitle>Services</SectionTitle>
          <a href="#contact" className="text-link">
            Start a project <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="services">
          {services.map(({ name, copy, project }) => (
            <Link key={name} href={'/work/' + project}>
              <h3>{name}</h3>
              <p>{copy}</p>
              <span className="text-link">
                <span className="sr-only">See </span>
                {projects.find((p) => p.slug === project)?.name}
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
