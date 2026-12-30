export type Screen = { src: string; description: string }
export type GalleryInfo = { caption: string; screens: Screen[]; width: number; height: number }
export const presentations: Record<string, GalleryInfo> = {
  'shop-pro': {
    caption: 'Shop Pro · Demo accounts',
    width: 2160,
    height: 1350,
    screens: [
      { src: 'overview.webp', description: 'Daily income and expenses on the business dashboard' },
      { src: 'quick-entry.webp', description: 'Quick entry for an everyday transaction' },
      { src: 'receivables.webp', description: 'Tracking outstanding receivables' },
      { src: 'balance-sheet.webp', description: 'A balance sheet with assets and liabilities' },
      { src: 'overview-dark.webp', description: 'Dashboard in dark mode' },
      { src: 'quick-entry-dark.webp', description: 'Quick entry in dark mode' },
    ].map((screen) => ({ ...screen, src: '/media/shop-pro/' + screen.src })),
  },
  hisaab: {
    caption: 'Android alpha · Fictional records',
    width: 840,
    height: 1840,
    screens: [
      { src: 'home.png', description: 'Balances and reminders on the home screen' },
      { src: 'money.png', description: 'A breakdown of personal accounts' },
      { src: 'people.png', description: 'Balances shared with individual people' },
      { src: 'home-dark.png', description: 'Home in dark mode' },
    ].map((screen) => ({ ...screen, src: '/media/hisaab/' + screen.src })),
  },
  jalvoro: {
    caption: 'JALVORO · Concept illustration',
    width: 1600,
    height: 720,
    screens: [
      {
        src: '/media/jalvoro.svg',
        description: 'A connected view of accounts, savings goals and spending',
      },
    ],
  },
}
