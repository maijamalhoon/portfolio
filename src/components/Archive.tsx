'use client'

import { useRef, useSyncExternalStore } from 'react'
import {
  Activity,
  ArrowUpRight,
  BookUser,
  Calculator,
  Camera,
  CodeXml,
  DatabaseZap,
  FilePenLine,
  Flag,
  Keyboard,
  Layers,
  NotebookPen,
  PanelsTopLeft,
  Printer,
  ReceiptText,
  RotateCcw,
  Search,
  ShoppingBag,
  Smartphone,
  TabletSmartphone,
  UsersRound,
  Wallet,
  WalletCards,
  X,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'
import { filters, projects } from '@/data/projects'
import { languages, tools } from '@/data/stack'

const marks: Record<string, [LucideIcon, string]> = {
  'shop-pro': [WalletCards, 'mint'],
  paypulse: [Activity, 'iris'],
  'paypulse-staff': [ReceiptText, 'mint'],
  jalvoro: [Layers, 'navy'],
  photopro: [Camera, 'apricot'],
  nexrush: [Flag, 'night'],
  hisaab: [Wallet, 'lemon'],
  veyron: [UsersRound, 'navy'],
  'hisaab-v2': [PanelsTopLeft, 'lemon'],
  'precision-studio': [FilePenLine, 'mint'],
  typenow: [Keyboard, 'apricot'],
  'yaqoob-enterprises': [Printer, 'iris'],
  'jalvoro-os': [Smartphone, 'navy'],
  'aqvora-plus': [Calculator, 'mint'],
  'my-shop': [ShoppingBag, 'lemon'],
  'jalvoro-mobile': [TabletSmartphone, 'navy'],
  nexora: [NotebookPen, 'apricot'],
  'paypulse-db-review': [DatabaseZap, 'iris'],
  'github-profile': [BookUser, 'night'],
  portfolio: [CodeXml, 'apricot'],
}

const labels = ['All', ...filters]

const index = projects.map((project) => ({
  project,
  title: project.name.toLowerCase(),
  searchable: [
    project.name,
    project.category,
    project.status,
    project.overview,
    project.tagline,
    ...project.features,
    ...project.stack,
    ...project.filters,
  ]
    .join(' ')
    .toLowerCase(),
}))

function subscribe(update: () => void) {
  window.addEventListener('popstate', update)
  window.addEventListener('filterchange', update)
  return () => {
    window.removeEventListener('popstate', update)
    window.removeEventListener('filterchange', update)
  }
}

function setOptions(query: string, filter: string) {
  const url = new URL(location.href)
  if (query) url.searchParams.set('q', query)
  else url.searchParams.delete('q')
  url.searchParams.delete('tool')
  if (filter !== 'All') url.searchParams.set('category', filter)
  else url.searchParams.delete('category')
  window.history.replaceState(null, '', url)
  window.dispatchEvent(new Event('filterchange'))
}

export function Archive() {
  const input = useRef<HTMLInputElement>(null)
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => '',
  )
  const params = new URLSearchParams(search)
  const query = params.get('q') ?? ''
  const filter = labels.find((label) => label === params.get('category')) ?? 'All'
  const tool = [...tools, ...languages].find(({ name }) => name === params.get('tool'))
  const phrase = query.toLowerCase().trim().replace(/\s+/g, ' ')
  const terms = phrase.split(' ')
  const byTitle = terms.length > 1 && index.some(({ title }) => title.includes(phrase))
  const result = index.filter(({ project, title, searchable }) => {
    if (tool && !tool.slugs.includes(project.slug)) return false
    if (filter !== 'All' && !project.filters.includes(filter)) return false
    // Keep named searches such as "Shop Pro" together. A feature search can span fields.
    if (byTitle) return title.includes(phrase)
    return terms.every((term) => searchable.includes(term))
  })

  function clear(category: string) {
    setOptions('', category)
    input.current?.focus()
  }

  return (
    <>
      <search className="archive-search" aria-label="Projects">
        <Search aria-hidden="true" size={21} />
        <input
          type="search"
          ref={input}
          aria-label="Search projects"
          placeholder="Search by name or technology"
          value={query}
          onChange={(e) => setOptions(e.target.value, filter)}
        />
        {query && (
          <button className="icon-btn" aria-label="Clear search" onClick={() => clear(filter)}>
            <X size={20} />
          </button>
        )}
      </search>
      <div className="filters" role="group" aria-label="Filter by category">
        {labels.map((label) => (
          <button
            key={label}
            aria-pressed={label === filter}
            onClick={() => setOptions(query, label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="result-summary">
        <p role="status" aria-atomic="true">
          {tool || phrase || filter !== 'All' ? result.length + ' of ' : ''}
          {projects.length} projects{tool && ' use ' + tool.name}
        </p>
        {(tool || filter !== 'All') && result.length > 0 && (
          <button className="text-link" onClick={() => clear('All')}>
            <RotateCcw size={15} /> Clear all filters
          </button>
        )}
      </div>
      {result.length ? (
        <ul className="results">
          {result.map(({ project }) => {
            const [Icon, tone] = marks[project.slug] ?? [CodeXml, 'apricot']
            const matches =
              phrase && !byTitle
                ? project.stack.filter((tool) =>
                    terms.some((term) => term.length > 1 && tool.toLowerCase().includes(term)),
                  )
                : []
            return (
              <li key={project.slug}>
                <Link prefetch={false} href={'/work/' + project.slug}>
                  <span className="result-mark" data-tone={tone} aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h2>{project.name}</h2>
                    <p>{project.tagline}</p>
                    {matches.length > 0 && (
                      <p className="matched-tools">
                        <span className="sr-only">Matching tools </span>
                        {matches.join(' · ')}
                      </p>
                    )}
                  </div>
                  <span className="result-category">{project.category}</span>
                  <span className="result-state">{project.status}</span>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="empty">
          <h2>No matches</h2>
          <p>Try another technology or a different category.</p>
          <button className="btn" onClick={() => clear('All')}>
            Clear all filters
          </button>
        </div>
      )}
    </>
  )
}
