'use client'
import { useState } from 'react'
import { PhotoPrint, PulseDiagram } from './Diagrams'

const payroll = [
  ['Attendance', 'Read the attendance sheet and check leave, late arrivals and half days.'],
  ['Adjustments', 'Apply salary changes, then account for advances, loans and other deductions.'],
  ['Approval', 'Review department totals before preparing payment sheets and individual payslips.'],
]
export function Workflow({ print }: { print: boolean }) {
  const [index, select] = useState(0)
  const options = print ? ['4R', 'A4'] : payroll.map(([label]) => label)
  return (
    <figure className={'workflow ' + (print ? 'cover-photopro' : 'cover-paypulse')}>
      <div className="workflow-graphic">
        {print ? <PhotoPrint layout={index === 0 ? '4R' : 'A4'} /> : <PulseDiagram step={index} />}
      </div>
      <figcaption>
        <h2>{print ? 'Photo layouts' : 'A payroll cycle'}</h2>
        <div role="group" aria-label={print ? 'Paper size' : 'Payroll step'} className="segmented">
          {options.map((o, i) => (
            <button key={o} aria-pressed={i === index} onClick={() => select(i)}>
              {o}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {print
            ? index === 0
              ? 'A small print for a single order.'
              : 'A full sheet for a larger batch.'
            : payroll[index][1]}
        </p>
        <small>
          {print
            ? 'Layout illustration. Actual capacity depends on photo size and margins.'
            : 'Workflow illustration. All figures are examples.'}
        </small>
      </figcaption>
    </figure>
  )
}
