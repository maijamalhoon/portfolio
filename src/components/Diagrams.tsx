import Image from 'next/image'
import { Activity, Check } from 'lucide-react'
import { profile } from '@/data/profile'
import './diagrams.css'

export function PulseDiagram({ step = 2 }: { step?: number }) {
  return (
    <div className="pulse-diagram" aria-hidden="true">
      <div className="pulse-title">
        <Activity size={26} /> Monthly payroll{' '}
        <span>● &nbsp; {['Imported', 'Checked', 'Reviewed'][step]}</span>
      </div>
      <div className="pay-detail">
        <div>
          <strong>Payroll breakdown</strong>
          <div className="pay-bars">
            {[44, 56, 50, 69, 64, 80, 76, 90, 97].map((h, i) => (
              <i key={i} style={{ height: h + '%' }} />
            ))}
          </div>
        </div>
        <div>
          <strong>Approval checklist</strong>
          {['Import attendance', 'Review adjustments', 'Verify payments'].map((label, i) => (
            <p className={i > step ? 'pending' : undefined} key={label}>
              <Check size={13} />
              {label}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PhotoPrint({ layout = '4R' }: { layout?: '4R' | 'A4' }) {
  return (
    <div aria-hidden="true" className={'print-sheet print-' + layout}>
      {Array.from({ length: layout === '4R' ? 6 : 20 }, (_, i) => (
        <Image src={profile.photo} width={145} height={182} key={i} alt="" />
      ))}
    </div>
  )
}
