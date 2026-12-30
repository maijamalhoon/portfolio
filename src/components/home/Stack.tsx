import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { alsoUses, depth, languages, projectName } from '@/data/stack'

/** The width of each word on the font's own axis, from the number of projects behind it. */
const most = Math.max(...languages.map(({ slugs }) => slugs.length))
const stretch = (count: number) => Math.round(58 + 78 * Math.sqrt((count - 1) / (most - 1)))

export function Stack() {
  return (
    <section id="stack" className="field-yellow">
      <div className="wrap">
        <div className="stack-head">
          <h2 className="display" data-in="press">
            Languages
          </h2>
          <p data-in="rise">
            The wider the word, the more of my projects are written in it. The number is how many.
          </p>
        </div>
        <ul className="languages">
          {languages.map(({ name, slugs, use }) => (
            <li
              key={name}
              data-in="press"
              style={{ '--stretch': stretch(slugs.length) + '%' } as object}
            >
              <Link href={slugs.length > 1 ? '/work?q=' + name : '/work/' + slugs[0]}>
                <strong>{name}</strong>
                <span className="count">{slugs.length}</span>
                <span className="use">{use}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="stack-head">
          <h2 className="display" data-in="press">
            The hard parts
          </h2>
          <p data-in="rise">Where the interesting work is, and the project that shows it.</p>
        </div>
        <ul className="depth">
          {depth.map(({ what, how, slug }) => (
            <li key={what} data-in="rise">
              <h3>{what}</h3>
              <p>{how}</p>
              <Link className="text-link" href={'/work/' + slug}>
                {projectName(slug)} <ArrowRight size={17} />
              </Link>
            </li>
          ))}
        </ul>
        <p className="also" data-in="rise">
          Also in my toolbox: {alsoUses.slice(0, -1).join(', ')} and {alsoUses.at(-1)}.
        </p>
      </div>
    </section>
  )
}
