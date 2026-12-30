'use client'
import { Printer } from 'lucide-react'

export function PrintButton() {
  return (
    <button className="btn" onClick={() => window.print()}>
      Print or save as PDF <Printer size={18} />
    </button>
  )
}
