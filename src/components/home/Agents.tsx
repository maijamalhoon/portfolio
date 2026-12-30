import { ArrowUpRight } from 'lucide-react'
import { agents } from '@/data/stack'

const rules = 'https://github.com/yaqoobenterprises/Shop-Pro-Launch/blob/main/AGENTS.md'

/** Quotes are copied word for word from AGENTS.md in the Shop Pro repository. */
const steps = [
  {
    title: 'Write the rules down',
    text: 'What the app must never get wrong goes in a file before any code does.',
    quote:
      'Represent money as integer minor units, with checked arithmetic and the shared money helpers.',
  },
  {
    title: 'Look first, then plan',
    text: 'The agent reads how things work today and writes a plan I can say no to.',
    quote:
      'For multi-step changes, audit the current behavior, document the design and acceptance criteria, and plan the affected files, data transitions, and checks before implementing.',
  },
  {
    title: 'Keep the job small',
    text: 'One change at a time, so I can read all of it.',
    quote: 'Deliver the requested outcome with the smallest safe change.',
  },
  {
    title: 'Ask for proof',
    text: 'Tests, the real screen on a phone, and a plain list of what was not checked.',
    quote: 'Report what changed, what you verified, and any concrete limitations.',
  },
  {
    title: 'I press the button',
    text: 'Going live, touching real records and moving money wait for my yes.',
    quote:
      'Do not apply production migrations, delete financial records, or perform live account/payment changes without the required user authorization',
    open: true,
  },
]

const words = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']

export function Agents() {
  return (
    <section id="agents" className="field-ink">
      <div className="wrap">
        <div className="stack-head">
          <h2 className="display" data-in="press">
            AI agents
          </h2>
          <p data-in="rise">
            Agents write a lot of code with me. {words[agents.length]} of my projects carry a rule
            file they have to read first. This is how a change gets made, with the actual lines from
            Shop Pro’s file.
          </p>
        </div>
        <ol className="steps">
          {steps.map(({ title, text, quote, open }, i) => (
            <li key={title} data-in="mark">
              <span className="step-number" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <blockquote cite={rules}>
                <span>
                  {quote}
                  {open && '…'}
                </span>
              </blockquote>
            </li>
          ))}
        </ol>
        <a className="text-link" href={rules}>
          Read the whole rule file <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  )
}
