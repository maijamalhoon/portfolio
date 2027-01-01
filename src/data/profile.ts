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
  work: [
    {
      role: 'Independent developer',
      place: 'Independent practice',
      description:
        'I design, build and test software across the web, desktop and mobile, from the first sketch to the database.',
    },
    {
      role: 'Accountant',
      place: 'Toyota Society Motors Pvt. Ltd.',
      description:
        'A small mistake in the books makes work for everyone after it. That is why I care so much about checks at the moment of entry and records you can trace back.',
    },
    {
      role: 'Business operations',
      place: 'Yaqoob Enterprises',
      description:
        'Working in printing and documentation has given me a close look at pricing, customer inquiries and the repetitive steps between an order and a finished print.',
    },
  ],
}
/** In the order the sections stand on the home page. */
export const navigation = [
  ['work', 'Work'],
  ['stack', 'Stack'],
  ['about', 'About'],
  ['hire', 'Hire me'],
] as const
