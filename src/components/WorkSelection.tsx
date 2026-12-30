'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, LayoutGrid, List } from 'lucide-react'
import { SectionTitle } from './SectionTitle'

export function WorkSelection({ children }: { children: ReactNode }) {
  const [list, setList] = useState(false)

  return (
    <>
      <div className="section-head">
        <SectionTitle>Selected work</SectionTitle>
        <div className="view-switch" role="group" aria-label="Selected work layout">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={!list}
            aria-controls="featured-projects"
            onClick={() => setList(false)}
          >
            <LayoutGrid size={18} />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={list}
            aria-controls="featured-projects"
            onClick={() => setList(true)}
          >
            <List size={21} />
          </button>
        </div>
        <Link href="/work" className="text-link">
          All projects <ArrowRight size={19} />
        </Link>
      </div>
      <div id="featured-projects" className={list ? 'covers covers-list' : 'covers'}>
        {children}
      </div>
    </>
  )
}
