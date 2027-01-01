export const profile = {
  name: 'Jamal Yaqoob',
  fullName: 'Jamal Bin Yaqoob',
  nickname: 'Jimmy',
  handle: 'maijamalhoon',
  photo: '/media/jamal-yaqoob.jpg',
  email: 'jamalarain186@gmail.com',
  /** With the country code and no plus sign, the way wa.me wants it. */
  whatsapp: '923282685435',
  location: 'Karachi, Pakistan',
  timezone: 'Asia/Karachi',
  role: 'Accountant and full-stack developer',
  philosophy: 'Make it useful first, make it clear, then make it excellent.',
  links: {
    GitHub: 'https://github.com/maijamalhoon',
    LinkedIn: 'https://www.linkedin.com/in/jamalyaqoob/',
    'Business GitHub': 'https://github.com/yaqoobenterprises',
  },
  /** Told to search engines, but not shown on the page. */
  alsoAt: [
    'https://www.instagram.com/maijamalhoon/',
    'https://www.facebook.com/profile.php?id=100089029899405',
  ],
  /** The front page tells it in three parts. */
  work: [
    {
      role: 'Accountant',
      place: 'Toyota Society Motors, since April 2025',
      description:
        'I started at the cash counter and now keep the accounts: salaries, commissions, bank reconciliation and ledgers. When something stops working, the office calls my name, so I am the IT person too.',
    },
    {
      role: 'Full-stack developer',
      place: 'My own projects',
      description:
        'I design, build and test software for the web, the desktop and the phone, from the first sketch to the database. My payroll system makes the salaries of 200 employees.',
    },
    {
      role: 'Owner',
      place: 'Yaqoob Enterprises, print shop',
      description:
        'My shop shows me every step between an order and a finished print, and which of them software can take away. I built its website too.',
      link: { label: 'Rated 5.0 on Google', href: 'https://maps.app.goo.gl/fxKpDcfcnYVKojGv6' },
    },
  ] as {
    role: string
    place: string
    description: string
    link?: { label: string; href: string }
  }[],
  /** The CV has every job, newest first. */
  jobs: [
    {
      role: 'Accountant',
      place: 'Toyota Society Motors',
      dates: 'Aug 2026 to now',
      points: [
        'Ledgers, journal vouchers and entries for several banks',
        'Monthly salaries, and commissions for sales, recovery, CR and MRS',
        'Cash, payments, bank reconciliation and daily reports on the DMS',
        'IT as well: the office calls me first when something stops working',
      ],
    },
    {
      role: 'Assistant Accountant',
      place: 'Toyota Society Motors',
      dates: 'Jun 2025 to Aug 2026',
      points: ['Salaries, commissions, bank reconciliation and daily cash flow reports'],
    },
    {
      role: 'Cashier',
      place: 'Toyota Society Motors',
      dates: 'Apr 2025 to Jun 2025',
      points: ['Cash, card, corporate and warranty billing, daily settlement and closing'],
    },
    {
      role: 'Cashier',
      place: 'Toyota Creek Motors',
      dates: 'Sep 2024 to Apr 2025',
      points: ['Billing, cash handling, reconciliation and end-of-day reports'],
    },
    {
      role: 'Computer Assistant and Digitizer',
      place: 'GeoAxis, PARCO',
      dates: 'Feb 2024 to Aug 2024',
      points: ['Digitized and filed office records, Excel work and basic accounts'],
    },
  ],
  education: {
    what: 'Bachelor’s in Computer Science',
    where: 'Allama Iqbal Open University',
    dates: '2025 to now',
  },
}
/** In the order the sections stand on the home page. */
export const navigation = [
  ['work', 'Work'],
  ['services', 'Services'],
  ['about', 'About'],
] as const
