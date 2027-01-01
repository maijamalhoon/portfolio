import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { profile } from '@/data/profile'

export function About() {
  return (
    <section id="about" className="field-pink">
      <div className="wrap about">
        <figure className="polaroid" data-in="hang">
          <Image
            src={profile.photo}
            width={460}
            height={460}
            sizes="(max-width: 760px) 62vw, 340px"
            quality={90}
            alt="Jamal Bin Yaqoob"
          />
          <figcaption>Jimmy, to most people</figcaption>
        </figure>
        <div className="about-text">
          <h2 className="display" data-in="press">
            About me
          </h2>
          <p data-in="rise">
            I’m {profile.fullName}. At my desk job I see how one small mistake in the books makes
            work for everyone after it. At my printing business I see how many steps sit between an
            order and a finished print.
          </p>
          <p data-in="rise">
            Most of what I build starts in one of those two places. The racing game has no such
            excuse. I’m also studying Computer Science at Allama Iqbal Open University.
          </p>
          <p className="motto" data-in="rise">
            “{profile.philosophy}”
          </p>
        </div>
        <div className="jobs">
          <h3 className="sr-only">Experience</h3>
          {profile.work.map((job) => (
            <article key={job.role} data-in="rise">
              <h4>{job.role}</h4>
              <div>{job.place}</div>
              <p>{job.description}</p>
              {job.link && (
                <a className="text-link" href={job.link.href}>
                  {job.link.label} <ArrowUpRight size={17} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
