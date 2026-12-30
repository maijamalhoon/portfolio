export const profile = {
  name: 'Jamal Yaqoob',
  fullName: 'Jamal Bin Yaqoob',
  nickname: 'Jimmy',
  handle: 'maijamalhoon',
  photo: '/media/jamal-yaqoob.jpg',
  email: 'jamalarain186@gmail.com',
  location: 'Karachi, Pakistan',
  timezone: 'Asia/Karachi',
  role: 'Accountant and full-stack developer',
  intro: 'building finance apps, business software and the occasional 3D racing game.',
  motto: 'Work Hard. Take Action. Believe. Fail. Repeat.',
  philosophy: 'Make it useful first, make it clear, then make it excellent.',
  links: {
    GitHub: 'https://github.com/maijamalhoon',
    LinkedIn: 'https://www.linkedin.com/in/jamalyaqoob/',
    Instagram: 'https://www.instagram.com/maijamalhoon/',
    Facebook: 'https://www.facebook.com/profile.php?id=100089029899405',
    'Business GitHub': 'https://github.com/yaqoobenterprises',
  },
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
        'At the cash desk, I see how a small recording mistake can create work for everyone down the line. It shapes how I think about validation and clear, traceable records.',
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
  ['playground', 'Play'],
] as const
export const inquiries = {
  'Hire me': 'Job opportunity',
  'Start a project': 'Project inquiry',
  Collaborate: 'Collaboration idea',
  'Say hello': 'Hello Jamal',
}
export const skills = [
  {
    label: 'Frontend',
    skills:
      'React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Vite, Responsive design, Component architecture',
    project: 'precision-studio',
  },
  {
    label: 'Backend & data',
    skills:
      'Node.js, Express.js, Supabase, PostgreSQL, SQLite, REST APIs, Row Level Security, Authentication, Database migrations, Financial domain logic',
    project: 'shop-pro',
  },
  {
    label: 'Mobile & desktop',
    skills: 'Flutter, Dart, React Native, Expo, Python, PySide6, Qt, Progressive Web Apps',
    project: 'hisaab',
  },
  {
    label: 'AI & computer vision',
    skills: 'OpenCV, ONNX Runtime, Image processing, Offline AI, AI-assisted workflows',
    project: 'photopro',
  },
  {
    label: 'Graphics & data visualization',
    skills: 'Babylon.js, WebGL, Apache ECharts, Recharts, Interactive charts',
    project: 'nexrush',
  },
  {
    label: 'Engineering & deployment',
    skills:
      'Git, GitHub, GitHub Actions, CI/CD, Vercel, Docker, Automated testing, Vitest, Playwright, Database validation, Application architecture',
    project: 'hisaab-v2',
  },
]
export const services = [
  {
    name: 'Websites & web apps',
    copy: 'Custom websites, full-stack web apps, content management and database-backed tools.',
    project: 'yaqoob-enterprises',
  },
  {
    name: 'Business software',
    copy: 'Employee records, payroll, inventory and sales systems built around the way your team works.',
    project: 'paypulse',
  },
  {
    name: 'Finance & analytics',
    copy: 'Accounting workflows, financial tracking, interactive dashboards and reports you can act on.',
    project: 'shop-pro',
  },
  {
    name: 'Mobile apps',
    copy: 'Mobile-first products with local storage, reminders and thoughtful privacy controls.',
    project: 'hisaab',
  },
  {
    name: 'AI & automation',
    copy: 'Desktop applications, offline image processing and AI-assisted tools for repetitive work.',
    project: 'photopro',
  },
  {
    name: 'Product design & iteration',
    copy: 'Interactive prototypes, interface implementation and usability improvements to existing applications.',
    project: 'hisaab-v2',
  },
]
