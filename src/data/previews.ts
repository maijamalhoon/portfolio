export type Screen = { src: string; description: string; width: number; height: number }
export type GalleryInfo = { kind: 'wide' | 'phone'; caption: string; screens: Screen[] }

const set = (folder: string, width: number, height: number, screens: [string, string][]) =>
  screens.map(([file, description]) => ({
    src: `/media/${folder}/${file}`,
    description,
    width,
    height,
  }))

/** Real screens. Every name and amount in them is made up. */
export const presentations: Record<string, GalleryInfo> = {
  'shop-pro': {
    kind: 'wide',
    caption: 'Shop Pro with its demo accounts.',
    screens: set('shop-pro', 2160, 1350, [
      ['overview.webp', 'Daily income and expenses on the dashboard'],
      ['quick-entry.webp', 'Quick Entry for a sale or an expense'],
      ['receivables.webp', 'Who still owes the shop, the receivables'],
      ['balance-sheet.webp', 'The balance sheet'],
      ['overview-dark.webp', 'The dashboard in the dark theme'],
      ['quick-entry-dark.webp', 'Quick Entry in the dark theme'],
    ]),
  },
  paypulse: {
    kind: 'wide',
    caption: 'PayPulse with made-up people and amounts.',
    screens: [
      ...set('paypulse', 1600, 552, [['dashboard.webp', 'The month at a glance']]),
      ...set('paypulse', 1440, 506, [
        ['salary-sheet.webp', 'Making the salaries, everything added and taken off in one sheet'],
      ]),
      ...set('paypulse', 1440, 456, [
        ['month-total.webp', 'A finished month, split by bank and cash'],
      ]),
      ...set('paypulse', 780, 1390, [['phone.webp', 'The same salary sheet on a phone']]),
    ],
  },
  'paypulse-staff': {
    kind: 'phone',
    caption: 'PayPulse Staff with a made-up employee.',
    screens: [
      ...set('paypulse-staff', 431, 911, [
        ['home.webp', 'The salary inside a ring of the month’s days'],
      ]),
      ...set('paypulse-staff', 446, 945, [['slips.webp', 'Every salary slip of the year']]),
      ...set('paypulse-staff', 448, 949, [['attendance.webp', 'The attendance calendar']]),
      ...set('paypulse-staff', 448, 949, [['loan.webp', 'What is left of a loan']]),
      ...set('paypulse-staff', 446, 946, [['home-dark.webp', 'Home in the dark theme']]),
    ],
  },
  veyron: {
    kind: 'wide',
    caption: 'VEYRON with made-up records. The company name is covered.',
    screens: set('veyron', 1440, 1000, [
      ['overview-light.webp', 'The month’s payroll and where it goes'],
      ['payroll.webp', 'Payroll by department'],
      ['attendance.webp', 'The attendance register'],
      ['employees.webp', 'The employee directory'],
      ['overview-dark.webp', 'The overview in the dark theme'],
    ]),
  },
  hisaab: {
    kind: 'phone',
    caption: 'The Android alpha with demo records.',
    screens: [
      ...set('hisaab', 840, 1840, [
        ['home.png', 'Home, with balances and what is due'],
        ['people.png', 'Who owes whom'],
        ['money.png', 'Every account in one place'],
      ]),
      ...set('hisaab', 630, 1380, [
        ['budgets.webp', 'A limit for each kind of spending'],
        ['reminder.webp', 'A reminder before a payment is due'],
      ]),
      ...set('hisaab', 840, 1840, [['home-dark.png', 'Home in the dark theme']]),
    ],
  },
  'yaqoob-enterprises': {
    kind: 'wide',
    caption: 'The live website of my print shop.',
    screens: set('yaqoob', 1430, 813, [['home.webp', 'The front page of Yaqoob Enterprises']]),
  },
  jalvoro: {
    kind: 'wide',
    caption: 'A drawing of the idea, not a screenshot.',
    screens: [
      {
        src: '/media/jalvoro.svg',
        description: 'Accounts, savings goals and spending in one view',
        width: 1600,
        height: 720,
      },
    ],
  },
}
