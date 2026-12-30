'use client'

import { useState } from 'react'

const total = 5000
const rupees = (amount: number) => 'Rs ' + amount.toLocaleString('en-US')

export function Ledger() {
  const [paid, setPaid] = useState(2000)
  const due = total - paid
  return (
    <section className="ledger" id="payment" aria-labelledby="ledger-heading">
      <div>
        <h2 id="ledger-heading">One sale, two entries</h2>
        <p>
          Try a {rupees(total)} credit sale. Move the slider to collect a payment and see what
          changes in the books.
        </p>
        <label htmlFor="collection">
          Payment received <output htmlFor="collection">{rupees(paid)}</output>
        </label>
        <input
          type="range"
          id="collection"
          min={0}
          max={total}
          step={250}
          value={paid}
          aria-valuetext={rupees(paid)}
          onChange={(e) => setPaid(Number(e.target.value))}
        />
      </div>
      <div className="receipt">
        <div className="spread">
          <strong>Shop Pro</strong>Example sale
        </div>
        <dl aria-live="polite">
          <div>
            <dt>Sales income</dt>
            <dd>{rupees(total)}</dd>
          </div>
          <div>
            <dt>Cash collected</dt>
            <dd>{rupees(paid)}</dd>
          </div>
          <div>
            <dt>Still owed</dt>
            <dd>{rupees(due)}</dd>
          </div>
        </dl>
        <p>
          {due === 0 ? 'Paid in full.' : paid === 0 ? 'Awaiting payment.' : 'Partly paid.'} Sales
          income stays the same.
        </p>
      </div>
    </section>
  )
}
