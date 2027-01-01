import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { depth, languages, projectName, toolHref } from '@/data/stack'

/** The width of each word on the font's own axis, from the number of projects behind it. */
const most = Math.max(...languages.map(({ slugs }) => slugs.length))
const stretch = (count: number) => Math.round(58 + 78 * Math.sqrt((count - 1) / (most - 1)))

export function Stack() {
  return (
    <section id="stack" className="field-yellow">
      <div className="wrap">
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
        <div className="languages">
          <h3>Written in</h3>
          <ul>
            {languages.map(({ name, slugs }) => (
              <li
                key={name}
                data-in="press"
                style={{ '--stretch': stretch(slugs.length) + '%' } as object}
              >
                <Link href={toolHref({ name, slugs })}>
                  <strong>{name}</strong>
                  <span>
                    {slugs.length} <span className="sr-only">projects</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p>The wider the word, the more of my projects use it. The number is how many.</p>
        </div>
      </div>
    </section>
  )
}
