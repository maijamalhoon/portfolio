import { projects } from './projects'

/**
 * Every tool here can be found in the code of the projects beside it.
 * `slugs` are the projects that use it. Add a tool only when a project shows it.
 */
export type Tone = 'white' | 'ink' | 'blue' | 'orange' | 'pink' | 'yellow'
export type Glyph =
  | 'atom'
  | 'bolt'
  | 'bot'
  | 'box'
  | 'braces'
  | 'brain'
  | 'bug'
  | 'chart'
  | 'cloud'
  | 'coffee'
  | 'database'
  | 'eye'
  | 'feather'
  | 'file'
  | 'gamepad'
  | 'globe'
  | 'layers'
  | 'lock'
  | 'monitor'
  | 'music'
  | 'phone'
  | 'server'
  | 'spark'
  | 'table'
  | 'terminal'
  | 'triangle'
  | 'wind'
  | 'workflow'

export type Tool = {
  name: string
  glyph: Glyph
  tone: Tone
  shape: 'tile' | 'pill'
  slugs: string[]
  /** Small screens get the first group only, so the pile stays light. */
  small?: boolean
}

const web = [
  'shop-pro',
  'paypulse',
  'jalvoro',
  'nexrush',
  'veyron',
  'hisaab-v2',
  'precision-studio',
  'typenow',
  'yaqoob-enterprises',
  'my-shop',
  'portfolio',
]
const next = [
  'paypulse',
  'jalvoro',
  'precision-studio',
  'typenow',
  'yaqoob-enterprises',
  'my-shop',
  'portfolio',
]
/** Projects with their own PostgreSQL tables and functions. */
const postgres = [
  'shop-pro',
  'paypulse',
  'jalvoro',
  'hisaab-v2',
  'precision-studio',
  'yaqoob-enterprises',
  'veyron',
]

const javascript = ['shop-pro', 'paypulse', 'yaqoob-enterprises', 'hisaab-v2', 'aqvora-plus']
/** Projects whose repository holds a rule file written for coding agents. */
export const agents = [
  'shop-pro',
  'paypulse',
  'veyron',
  'precision-studio',
  'hisaab-v2',
  'jalvoro-mobile',
]

export const tools: Tool[] = [
  {
    name: 'TypeScript',
    glyph: 'braces',
    tone: 'blue',
    shape: 'tile',
    slugs: [...web, 'paypulse-staff', 'jalvoro-mobile'],
    small: true,
  },
  {
    name: 'React',
    glyph: 'atom',
    tone: 'white',
    shape: 'tile',
    slugs: [...web, 'jalvoro-mobile'],
    small: true,
  },
  { name: 'Next.js', glyph: 'triangle', tone: 'ink', shape: 'tile', slugs: next, small: true },
  {
    name: 'PostgreSQL',
    glyph: 'database',
    tone: 'pink',
    shape: 'tile',
    slugs: [...postgres, 'paypulse-db-review'],
    small: true,
  },
  {
    name: 'Supabase',
    glyph: 'bolt',
    tone: 'yellow',
    shape: 'pill',
    slugs: [...postgres, 'hisaab', 'jalvoro-mobile', 'paypulse-staff'],
    small: true,
  },
  {
    name: 'Python',
    glyph: 'terminal',
    tone: 'yellow',
    shape: 'tile',
    slugs: ['photopro'],
    small: true,
  },
  {
    name: 'Flutter',
    glyph: 'feather',
    tone: 'blue',
    shape: 'tile',
    slugs: ['hisaab'],
    small: true,
  },
  {
    name: 'Babylon.js',
    glyph: 'gamepad',
    tone: 'ink',
    shape: 'pill',
    slugs: ['nexrush'],
    small: true,
  },
  { name: 'WebGL', glyph: 'box', tone: 'white', shape: 'tile', slugs: ['nexrush'], small: true },
  {
    name: 'AI agents',
    glyph: 'bot',
    tone: 'pink',
    shape: 'pill',
    slugs: agents,
    small: true,
  },
  { name: 'OpenCV', glyph: 'eye', tone: 'white', shape: 'tile', slugs: ['photopro'], small: true },
  {
    name: 'ONNX Runtime',
    glyph: 'brain',
    tone: 'yellow',
    shape: 'pill',
    slugs: ['photopro'],
    small: true,
  },
  { name: 'Kotlin', glyph: 'phone', tone: 'pink', shape: 'tile', slugs: ['jalvoro'], small: true },
  {
    name: 'Playwright',
    glyph: 'bug',
    tone: 'white',
    shape: 'pill',
    slugs: ['shop-pro', 'veyron', 'typenow', 'jalvoro', 'precision-studio', 'nexrush', 'portfolio'],
    small: true,
  },
  {
    name: 'React Native',
    glyph: 'phone',
    tone: 'blue',
    shape: 'pill',
    slugs: ['jalvoro-mobile'],
    small: true,
  },
  {
    name: 'Node.js',
    glyph: 'server',
    tone: 'ink',
    shape: 'tile',
    slugs: ['veyron', 'my-shop', 'aqvora-plus'],
    small: true,
  },
  {
    name: 'Tailwind CSS',
    glyph: 'wind',
    tone: 'white',
    shape: 'pill',
    slugs: ['shop-pro', 'jalvoro', 'precision-studio', 'yaqoob-enterprises', 'my-shop'],
    small: true,
  },
  {
    name: 'SQL',
    glyph: 'table',
    tone: 'yellow',
    shape: 'tile',
    slugs: [...postgres, 'hisaab', 'my-shop'],
    small: true,
  },
  { name: 'Dart', glyph: 'feather', tone: 'pink', shape: 'pill', slugs: ['hisaab'] },
  { name: 'Java', glyph: 'coffee', tone: 'white', shape: 'tile', slugs: ['jalvoro-os'] },
  {
    name: 'JavaScript',
    glyph: 'braces',
    tone: 'yellow',
    shape: 'pill',
    slugs: javascript,
  },
  {
    name: 'Vite',
    glyph: 'bolt',
    tone: 'pink',
    shape: 'tile',
    slugs: ['shop-pro', 'nexrush', 'veyron', 'hisaab-v2', 'paypulse-staff'],
  },
  { name: 'Preact', glyph: 'atom', tone: 'ink', shape: 'pill', slugs: ['paypulse-staff'] },
  {
    name: 'SQLite',
    glyph: 'database',
    tone: 'blue',
    shape: 'pill',
    slugs: ['hisaab', 'photopro', 'veyron', 'my-shop'],
  },
  {
    name: 'IndexedDB',
    glyph: 'layers',
    tone: 'white',
    shape: 'pill',
    slugs: ['shop-pro', 'typenow'],
  },
  { name: 'Web Audio', glyph: 'music', tone: 'pink', shape: 'pill', slugs: ['nexrush'] },
  { name: 'ECharts', glyph: 'chart', tone: 'blue', shape: 'tile', slugs: ['shop-pro', 'veyron'] },
  {
    name: 'Vitest',
    glyph: 'bug',
    tone: 'yellow',
    shape: 'pill',
    slugs: ['shop-pro', 'nexrush', 'hisaab-v2', 'typenow', 'jalvoro', 'precision-studio'],
  },
  { name: 'Expo', glyph: 'phone', tone: 'white', shape: 'tile', slugs: ['jalvoro-mobile'] },
  { name: 'Qt', glyph: 'monitor', tone: 'ink', shape: 'tile', slugs: ['photopro'] },
  {
    name: 'GitHub Actions',
    glyph: 'workflow',
    tone: 'ink',
    shape: 'pill',
    slugs: [
      'shop-pro',
      'paypulse',
      'veyron',
      'jalvoro',
      'nexrush',
      'hisaab',
      'typenow',
      'yaqoob-enterprises',
      'precision-studio',
      'jalvoro-os',
      'aqvora-plus',
    ],
  },
  {
    name: 'Vercel',
    glyph: 'cloud',
    tone: 'white',
    shape: 'pill',
    slugs: ['shop-pro', 'paypulse', 'yaqoob-enterprises', 'portfolio'],
  },
  { name: 'Express', glyph: 'server', tone: 'pink', shape: 'pill', slugs: ['veyron'] },
  { name: 'Riverpod', glyph: 'layers', tone: 'yellow', shape: 'pill', slugs: ['hisaab'] },
  { name: 'Cloudflare', glyph: 'cloud', tone: 'yellow', shape: 'pill', slugs: ['paypulse-staff'] },
  { name: 'Zod', glyph: 'lock', tone: 'blue', shape: 'tile', slugs: ['shop-pro', 'veyron'] },
  {
    name: 'TanStack Query',
    glyph: 'layers',
    tone: 'pink',
    shape: 'pill',
    slugs: ['shop-pro', 'jalvoro-mobile'],
  },
  { name: 'Workbox', glyph: 'box', tone: 'white', shape: 'pill', slugs: ['hisaab-v2', 'nexrush'] },
  { name: 'Motion', glyph: 'wind', tone: 'ink', shape: 'tile', slugs: ['jalvoro'] },
  { name: 'Anthropic SDK', glyph: 'spark', tone: 'white', shape: 'pill', slugs: ['jalvoro'] },
  { name: 'MCP', glyph: 'workflow', tone: 'blue', shape: 'tile', slugs: ['veyron'] },
]

export const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug

/** Languages with the projects that are written in them, most used first. */
export const languages: { name: string; slugs: string[]; use: string }[] = [
  {
    name: 'TypeScript',
    slugs: [...web, 'paypulse-staff', 'jalvoro-mobile'],
    use: 'Web apps, the racing game, phone apps',
  },
  { name: 'CSS', slugs: [...web, 'paypulse-staff'], use: 'Design systems, this site included' },
  {
    name: 'SQL',
    slugs: [...postgres, 'hisaab', 'my-shop'],
    use: 'Tables, access rules and salary functions',
  },
  { name: 'JavaScript', slugs: javascript, use: 'An accounting engine, workers, build scripts' },
  { name: 'Python', slugs: ['photopro'], use: 'Desktop photo studio with AI on the machine' },
  { name: 'Dart', slugs: ['hisaab'], use: 'Android money tracker' },
  { name: 'Kotlin', slugs: ['jalvoro'], use: 'Shared code for Android and iOS' },
  { name: 'Java', slugs: ['jalvoro-os'], use: 'Android launcher and settings' },
  { name: 'Bash', slugs: ['jalvoro-os'], use: 'Android system builds' },
]

/** Where a tool leads: its one project, or the list filtered to the projects that use it. */
export const toolHref = ({ name, slugs }: { name: string; slugs: string[] }) =>
  slugs.length > 1 ? '/work?tool=' + encodeURIComponent(name) : '/work/' + slugs[0]

/** The harder parts, each one checked in the code of the project it names. */
export const depth: { what: string; how: string; slug: string }[] = [
  {
    what: 'Game physics that never drift',
    how: 'The race runs in fixed steps, 60 a second, so a car handles the same on a slow phone and a fast PC.',
    slug: 'nexrush',
  },
  {
    what: 'Engine sound made from code',
    how: 'Two oscillators and a filter follow the revs. There is no recorded engine in the game.',
    slug: 'nexrush',
  },
  {
    what: 'Double-entry books',
    how: 'One sale posts to the ledger once. Amounts are whole paisa, so nothing is lost to rounding.',
    slug: 'shop-pro',
  },
  {
    what: 'Works with no internet',
    how: 'Entries wait in the browser’s own database and go up when the connection returns.',
    slug: 'shop-pro',
  },
  {
    what: 'Access rules inside the database',
    how: 'PostgreSQL decides who may read a salary, even if a screen has a mistake in it.',
    slug: 'paypulse',
  },
  {
    what: 'Excel read off the main thread',
    how: 'Salary and attendance files are read in a web worker, so the page keeps moving.',
    slug: 'paypulse',
  },
  {
    what: 'AI that stays on the computer',
    how: 'An ONNX model removes the background. The customer’s photo never leaves the shop.',
    slug: 'photopro',
  },
  {
    what: 'Encrypted backups',
    how: 'Backups are locked with AES-256 and open only with a recovery key you keep yourself.',
    slug: 'hisaab',
  },
  {
    what: 'Pages that break in the right place',
    how: 'A layout engine works out A4 and US Letter pages before anything is exported.',
    slug: 'precision-studio',
  },
  {
    what: 'One codebase, two phones',
    how: 'Kotlin Multiplatform holds the shared logic. Android screens are in Jetpack Compose.',
    slug: 'jalvoro',
  },
  {
    what: 'Two-step sign-in',
    how: 'Staff confirm with an authenticator app before they reach payroll.',
    slug: 'veyron',
  },
  {
    what: 'An Android launcher from source',
    how: 'Launcher, settings and control center, packaged for the Android system build.',
    slug: 'jalvoro-os',
  },
]

/** Listed on Jamal’s own GitHub profile, without a project here that shows them. */
export const alsoUses = [
  'C#',
  '.NET',
  'C++',
  'MongoDB',
  'MySQL',
  'Firebase',
  'Docker',
  'Linux',
  'PowerShell',
  'Figma',
  'Postman',
]
