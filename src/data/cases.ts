/** How each project page looks: the colour of its sheet and the path one piece of work takes. */
export type Tint = 'yellow' | 'pink' | 'orange' | 'sky' | 'night' | 'ink'

export const cases: Record<string, { tint: Tint; flow: string[] }> = {
  'shop-pro': {
    tint: 'pink',
    flow: [
      'A sale is typed in',
      'It waits on the device if the internet is down',
      'The database posts it once',
      'Ledger, balances and reports agree',
    ],
  },
  paypulse: {
    tint: 'yellow',
    flow: [
      'Attendance and salary sheets go in',
      'Rules, loans and raises are applied',
      'A person checks every change',
      'Payslips and the bank sheet come out',
    ],
  },
  'paypulse-staff': {
    tint: 'sky',
    flow: [
      'The office closes the month',
      'A small server function reads one person’s record',
      'The slip opens on their phone',
    ],
  },
  jalvoro: {
    tint: 'orange',
    flow: [
      'Accounts, bills and goals',
      'The database checks who is asking',
      'Charts for the period you pick',
    ],
  },
  photopro: {
    tint: 'yellow',
    flow: [
      'Take the portrait',
      'Eyes level, head the right size',
      'Background removed on the same computer',
      'A sheet ready to print and cut',
    ],
  },
  nexrush: {
    tint: 'night',
    flow: [
      'Keys, gamepad or touch',
      'The race moves in 60 equal steps a second',
      'Babylon.js draws it',
      'Web Audio makes the engine sing',
    ],
  },
  hisaab: {
    tint: 'orange',
    flow: [
      'A friend pays you back',
      'Your account and their balance both change',
      'The record is locked on the phone',
    ],
  },
  veyron: {
    tint: 'sky',
    flow: [
      'Attendance and salary changes',
      'Each department owns its share',
      'One payroll for the company',
      'Payments matched at the end',
    ],
  },
  'hisaab-v2': {
    tint: 'pink',
    flow: [
      'You pick a backup',
      'The file is checked first',
      'Your current records are kept safe',
      'You look at the change and say yes',
    ],
  },
  'precision-studio': {
    tint: 'yellow',
    flow: [
      'What you did, typed once',
      'Any template you like',
      'Page breaks worked out',
      'PDF, JPEG or Word',
    ],
  },
  typenow: {
    tint: 'orange',
    flow: ['You type', 'Every key gets its own score', 'The weak ones come back for practice'],
  },
  'yaqoob-enterprises': {
    tint: 'sky',
    flow: [
      'One rate list in the admin page',
      'Service pages and the calculator read it',
      'The customer sends the job on WhatsApp',
    ],
  },
  'jalvoro-os': {
    tint: 'ink',
    flow: [
      'A launcher, settings and a control center',
      'Each one a module for the Android build',
      'Packaged together for a device',
    ],
  },
  'aqvora-plus': {
    tint: 'pink',
    flow: [
      'An entry arrives',
      'Both sides must match',
      'It is posted',
      'A mistake is reversed, never erased',
    ],
  },
  'my-shop': {
    tint: 'yellow',
    flow: [
      'Pick a service',
      'Cash or bank',
      'Paper comes off the stock',
      'The ledger gets its line',
    ],
  },
  'jalvoro-mobile': {
    tint: 'orange',
    flow: [
      'Sign in once',
      'The phone keeps the session safe',
      'It renews itself when you come back',
    ],
  },
  nexora: {
    tint: 'sky',
    flow: ['One checkout', 'Sales wait if the line drops', 'Stock and accounts for every shop'],
  },
  'paypulse-db-review': {
    tint: 'ink',
    flow: [
      'A database change',
      'Tried on a separate copy',
      'Who can read what is checked',
      'Ready for review',
    ],
  },
  'github-profile': {
    tint: 'pink',
    flow: ['A short hello', 'What I like to work on', 'Projects to open first'],
  },
  portfolio: {
    tint: 'yellow',
    flow: [
      'Every project in one typed list',
      'A page is built for each',
      'The demos run in your browser',
    ],
  },
}
