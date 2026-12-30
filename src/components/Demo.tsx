'use client'

import { useId, useState, type ReactNode } from 'react'

type Row = { label: string; value: string; size: number }
type Slider = {
  title: string
  text: string
  label: string
  min: number
  max: number
  step: number
  start: number
  show: (value: number) => string
  paper: string
  rows: (value: number) => Row[]
  end: (value: number) => string
}

const rs = (amount: number) =>
  (amount < 0 ? '−' : '') + 'Rs ' + Math.abs(amount).toLocaleString('en-US')

/** Small working models of one idea from each project. All the numbers are examples. */
const sliders: Record<string, Slider> = {
  'shop-pro': {
    title: 'Try it: one sale, paid later',
    text: 'A customer takes goods worth Rs 5,000 and pays later. Collect some of it and watch the books.',
    label: 'Payment received',
    min: 0,
    max: 5000,
    step: 250,
    start: 2000,
    show: rs,
    paper: 'Example sale',
    rows: (paid) => [
      { label: 'Sales income', value: rs(5000), size: 1 },
      { label: 'Cash collected', value: rs(paid), size: paid / 5000 },
      { label: 'Still owed', value: rs(5000 - paid), size: 1 - paid / 5000 },
    ],
    end: (paid) =>
      (paid === 5000 ? 'Paid in full.' : paid ? 'Partly paid.' : 'Nothing paid yet.') +
      ' Sales income stays the same.',
  },
  paypulse: {
    title: 'Try it: from salary to bank',
    text: 'Somebody was away for part of the month and has a loan. What should reach the bank?',
    label: 'Days away',
    min: 0,
    max: 6,
    step: 1,
    start: 2,
    show: (days) => days + (days === 1 ? ' day' : ' days'),
    paper: 'Example payslip',
    rows: (days) => [
      { label: 'Salary', value: rs(52000), size: 1 },
      { label: 'Days away', value: days ? rs(-2000 * days) : rs(0), size: days / 8 },
      { label: 'Loan instalment', value: rs(-5000), size: 0.3 },
      { label: 'To the bank', value: rs(47000 - 2000 * days), size: 0.95 - days / 14 },
    ],
    end: () =>
      'Every line stays on the slip, so nobody has to ask why. The rules here are made up.',
  },
  hisaab: {
    title: 'Try it: a friend pays you back',
    text: 'Ahsan borrowed Rs 8,000 from you. Slide to record what comes back.',
    label: 'Paid back',
    min: 0,
    max: 8000,
    step: 500,
    start: 3000,
    show: rs,
    paper: 'Example records',
    rows: (back) => [
      { label: 'In your account', value: rs(20000 + back), size: 0.55 + back / 18000 },
      { label: 'Ahsan owes you', value: rs(8000 - back), size: 0.5 - back / 16000 },
      { label: 'Yours in total', value: rs(28000), size: 1 },
    ],
    end: () => 'One entry moves both numbers. The total never changes.',
  },
  jalvoro: {
    title: 'Try it: what can you spend?',
    text: 'There is Rs 90,000 in the bank and Rs 15,000 of it is for a savings goal. Add the bills.',
    label: 'Bills still to come',
    min: 0,
    max: 75000,
    step: 5000,
    start: 40000,
    show: rs,
    paper: 'Example month',
    rows: (bills) => [
      { label: 'In the bank', value: rs(90000), size: 1 },
      { label: 'Already spoken for', value: rs(15000 + bills), size: (15000 + bills) / 90000 },
      { label: 'Free to spend', value: rs(75000 - bills), size: (75000 - bills) / 90000 },
    ],
    end: (bills) =>
      bills > 60000
        ? 'The balance looks fine. The month does not.'
        : 'The bank balance alone would have told you Rs 90,000.',
  },
  nexrush: {
    title: 'Try it: change the screen',
    text: 'A cheap phone and a gaming PC draw a different number of frames every second.',
    label: 'Frames a second',
    min: 24,
    max: 144,
    step: 12,
    start: 144,
    show: String,
    paper: 'Steering checks in one second',
    rows: (frames) => [
      { label: 'If steering followed the screen', value: String(frames), size: frames / 144 },
      { label: 'In NEXRUSH', value: '60', size: 60 / 144 },
    ],
    end: () => 'The car handles the same on both.',
  },
  photopro: {
    title: 'Try it: the size on paper',
    text: 'A screen shows dots. A form asks for millimeters. The app does this sum for every photo.',
    label: 'Photo width',
    min: 20,
    max: 60,
    step: 1,
    start: 35,
    show: (mm) => mm + ' mm',
    paper: 'Printed at 300 dots an inch',
    rows: (mm) => [
      { label: 'On paper', value: mm + ' mm', size: mm / 60 },
      { label: 'Dots across', value: String(Math.round((mm / 25.4) * 300)), size: mm / 60 },
      {
        label: 'Side by side on a 6 inch sheet',
        value: String(Math.floor(154.4 / (mm + 2))),
        size: 20 / mm,
      },
    ],
    end: () => 'With 2 mm left between the photos for cutting.',
  },
  'my-shop': {
    title: 'Try it: sell some photocopies',
    text: 'A photocopy is a service, but the paper still has to come from somewhere.',
    label: 'Copies',
    min: 0,
    max: 200,
    step: 10,
    start: 60,
    show: String,
    paper: 'Example counter, Rs 10 a copy',
    rows: (copies) => [
      { label: 'In the till', value: rs(copies * 10), size: copies / 200 },
      { label: 'Sheets of paper left', value: String(500 - copies), size: 1 - copies / 400 },
      { label: 'Ledger, cash sales', value: rs(copies * 10), size: copies / 200 },
    ],
    end: () => 'One button at the counter, three places updated.',
  },
  'yaqoob-enterprises': {
    title: 'Try it: change one price',
    text: 'The price of a page is written down once. Everything else reads it from there.',
    label: 'Price of one page',
    min: 5,
    max: 30,
    step: 1,
    start: 10,
    show: rs,
    paper: 'Example price',
    rows: (price) => [
      { label: 'Service page', value: rs(price), size: price / 30 },
      { label: 'Calculator, 120 pages', value: rs(price * 120), size: price / 30 },
      { label: 'Full price list', value: rs(price), size: price / 30 },
    ],
    end: () => 'No two pages can quote a different price.',
  },
}

function SliderDemo({ demo }: { demo: Slider }) {
  const [value, setValue] = useState(demo.start)
  const id = useId()
  return (
    <DemoFrame
      title={demo.title}
      text={demo.text}
      control={
        <>
          <label htmlFor={id}>
            {demo.label} <output htmlFor={id}>{demo.show(value)}</output>
          </label>
          <input
            type="range"
            id={id}
            min={demo.min}
            max={demo.max}
            step={demo.step}
            value={value}
            aria-valuetext={demo.show(value)}
            onChange={(event) => setValue(Number(event.target.value))}
          />
        </>
      }
    >
      <div className="slip">
        <h3>{demo.paper}</h3>
        <dl>
          {demo.rows(value).map(({ label, value, size }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd style={{ fontStretch: 56 + 70 * Math.max(0, Math.min(1, size)) + '%' }}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p aria-live="polite">{demo.end(value)}</p>
      </div>
    </DemoFrame>
  )
}

function DemoFrame(props: {
  title: string
  text: string
  control: ReactNode
  children: ReactNode
}) {
  return (
    <section className="demo">
      <div className="demo-control">
        <h2>{props.title}</h2>
        <p>{props.text}</p>
        {props.control}
      </div>
      {props.children}
    </section>
  )
}

const entries = [
  ['Office rent, typed as Rs 5,000', 5000],
  ['The same entry turned around', -5000],
  ['Office rent, Rs 50,000', 50000],
] as const
const steps = ['Reverse it', 'Post it again', 'Start over']
const say = [
  'The amount is wrong. It should be Rs 50,000.',
  'The two lines cancel out. The mistake is still there to read.',
  'Fixed, with nothing erased.',
]

function ReversalDemo() {
  const [step, setStep] = useState(0)
  const total = entries.slice(0, step + 1).reduce((sum, [, amount]) => sum + amount, 0)
  return (
    <DemoFrame
      title="Try it: fix a mistake"
      text="Somebody typed one zero too few. In proper books you may not rub it out."
      control={
        <button className="btn" onClick={() => setStep((step + 1) % 3)}>
          {steps[step]}
        </button>
      }
    >
      <div className="slip">
        <h3>Example journal</h3>
        <dl>
          {entries.slice(0, step + 1).map(([label, amount]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{rs(amount)}</dd>
            </div>
          ))}
          <div>
            <dt>Rent in the accounts</dt>
            <dd style={{ fontStretch: total ? (total > 5000 ? '118%' : '80%') : '56%' }}>
              {rs(total)}
            </dd>
          </div>
        </dl>
        <p aria-live="polite">{say[step]}</p>
      </div>
    </DemoFrame>
  )
}

const perPage = 15

/** Fills pages line by line. A heading never stays behind without the line that follows it. */
function paginate(lines: number) {
  const blocks = [
    ...['Experience', ...Array<string>(lines).fill('')],
    ...['Education', '', '', ''],
    ...['Skills', '', ''],
  ]
  const pages: string[][] = [[]]
  blocks.forEach((block, i) => {
    const page = pages.at(-1)!
    const last = page.length === perPage - 1
    if (page.length === perPage || (last && block && blocks[i + 1] === '')) pages.push([block])
    else page.push(block)
  })
  return pages
}

function PagesDemo() {
  const [lines, setLines] = useState(6)
  const id = useId()
  const pages = paginate(lines)
  const moved = pages[1]?.find(Boolean)
  return (
    <DemoFrame
      title="Try it: add another job"
      text="Every line pushes the rest of the CV down. A heading may not be left alone at the bottom."
      control={
        <>
          <label htmlFor={id}>
            Lines of experience <output htmlFor={id}>{lines}</output>
          </label>
          <input
            type="range"
            id={id}
            min={3}
            max={18}
            value={lines}
            onChange={(event) => setLines(Number(event.target.value))}
          />
        </>
      }
    >
      <div>
        <div className="sheets-of-paper" aria-hidden="true">
          {[0, 1].map((number) => (
            <div key={number} data-empty={!pages[number] || undefined}>
              {pages[number]?.map((block, i) =>
                block ? (
                  <b key={i}>{block}</b>
                ) : (
                  <i key={i} style={{ width: 62 + ((i * 37) % 36) + '%' }} />
                ),
              )}
            </div>
          ))}
        </div>
        <p className="paper-note" aria-live="polite">
          {moved
            ? `${moved} has moved to page 2 and taken its first line along.`
            : pages[1]
              ? 'The last lines run on to page 2.'
              : 'It all fits on one page.'}
        </p>
      </div>
    </DemoFrame>
  )
}

const actions = [
  'See attendance',
  'Change a salary',
  'Approve the department’s share',
  'Record a payment',
]
const roles: Record<string, number[]> = {
  HR: [0, 1],
  'Department head': [0, 2],
  Finance: [3],
}

function RolesDemo() {
  const [role, setRole] = useState('HR')
  return (
    <DemoFrame
      title="Try it: who may do what"
      text="Three people work on the same payroll. Each one sees only their part of it."
      control={
        <div className="choices" role="group" aria-label="Role">
          {Object.keys(roles).map((name) => (
            <button key={name} aria-pressed={name === role} onClick={() => setRole(name)}>
              {name}
            </button>
          ))}
        </div>
      }
    >
      <div className="slip">
        <h3>Example roles</h3>
        <dl aria-live="polite">
          {actions.map((action, i) => {
            const allowed = roles[role].includes(i)
            return (
              <div key={action}>
                <dt>{action}</dt>
                <dd
                  style={{ fontStretch: allowed ? '125%' : '56%' }}
                  data-off={!allowed || undefined}
                >
                  {allowed ? 'Yes' : 'No'}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </DemoFrame>
  )
}

export function Demo({ slug }: { slug: string }) {
  if (slug === 'aqvora-plus') return <ReversalDemo />
  if (slug === 'precision-studio') return <PagesDemo />
  if (slug === 'veyron') return <RolesDemo />
  return <SliderDemo demo={sliders[slug]} />
}
