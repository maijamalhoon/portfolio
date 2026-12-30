export type Project = {
  slug: string
  name: string
  category: string
  filters: string[]
  status: string
  kind: 'product' | 'prototype' | 'concept' | 'support' | 'profile'
  tagline: string
  overview: string
  problem: string
  audience: string
  architecture: string
  features: string[]
  stack: string[]
  repo?: string
  live?: string
  download?: string
  note?: string
  planned?: string
}

export const filters: string[] = [
  'Finance',
  'Business',
  'Web',
  'Mobile',
  'Desktop',
  'AI',
  'Games',
  'Systems',
  'Research',
  'Other',
]

// Only public destinations belong here. Private work is described at the workflow level.
const personal = 'https://github.com/maijamalhoon'
const business = 'https://github.com/yaqoobenterprises'

export const projects: Project[] = [
  {
    slug: 'shop-pro',
    name: 'Shop Pro',
    category: 'Small business accounting',
    filters: ['Finance', 'Business', 'Web', 'AI'],
    status: 'In production',
    kind: 'product',
    tagline: 'A cash book with double-entry accounting underneath',
    overview:
      'I built Shop Pro so a shopkeeper can record a sale in a few taps and a bookkeeper can follow that same sale all the way to the general ledger.',
    problem:
      'When a customer buys on credit and pays later, the shop sees two events. Counting both as income inflates sales. Shop Pro records the sale once and applies the later payment to the balance owed.',
    audience: 'Shop owners and small business bookkeepers',
    architecture:
      'A React progressive web app sends entries to Supabase, where PostgreSQL manages postings and balances. IndexedDB queues pending entries offline. Corrections and full reports can require a connection.',
    features: [
      'Quick Entry for cash, bank and credit income or expenses',
      'Customer and supplier balances, settlements and account transfers',
      'A chart of accounts, journal entries and an inspectable general ledger',
      'Interactive financial charts, period reports and spreadsheet exports',
      'Installable app with cloud sync and optional LedgerMate AI for signed-in users',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Apache ECharts',
      'IndexedDB',
      'Vercel',
    ],
    repo: `${business}/Shop-Pro-Launch`,
    live: 'https://shop-pro-launch.vercel.app/',
  },
  {
    slug: 'paypulse',
    name: 'PayPulse',
    category: 'Enterprise payroll',
    filters: ['Business', 'Finance', 'Web'],
    status: 'In business use · Private',
    kind: 'product',
    tagline: 'From attendance sheets to monthly payroll',
    overview:
      'PayPulse brings attendance, salary calculations, approvals and payslips into one monthly process that a whole company runs on.',
    problem:
      'A half day, a salary increase and a loan repayment can all affect the same payslip. The payroll team needs to trace each adjustment before approving a bank payment.',
    audience: 'Payroll staff, HR teams and managers',
    architecture:
      'SheetJS reads attendance and salary spreadsheets into a Next.js application. PostgreSQL enforces access rules and retains versions of financial records for review. React PDF generates individual payslips.',
    features: [
      'Employment records, attendance, leave, late arrivals and half days',
      'Monthly salary validation, increments and automatic deductions',
      'Loan and advance repayments with outstanding balances',
      'Department breakdowns, approval reports and bank payment sheets',
      'PDF payslips with support for WhatsApp delivery',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'SheetJS',
      'React PDF',
      'Vercel',
    ],
    note: 'This is an internal system. The code and the employee records are private. The screens here use made-up people and amounts.',
  },
  {
    slug: 'paypulse-staff',
    name: 'PayPulse Staff',
    category: 'Employee phone app',
    filters: ['Business', 'Finance', 'Mobile', 'Web'],
    status: 'Live · Private',
    kind: 'product',
    tagline: 'Your payslip, on your own phone',
    overview:
      'PayPulse Staff gives each employee their own salary slip, attendance, leave and loan balance. The salary sits inside a ring of the month’s days, so a late or a leave is visible at once.',
    problem:
      'Someone who has just been paid wants to know three things: how much came, what was cut and why, and how much of a loan is left. Each answer is one tap away.',
    audience: 'Employees who want to check their own record',
    architecture:
      'A small Preact app reads one person’s record through Supabase Edge Functions. It has no way to change a record, and every login is made and closed from PayPulse.',
    features: [
      'Monthly salary slips with every addition and deduction explained',
      'A calendar of lates, half days, leave and extra days',
      'Loan and advance balances with each repayment',
      'Phone notifications that never show an amount',
      'A Hide button for amounts, and light and dark themes',
    ],
    stack: [
      'Preact',
      'TypeScript',
      'Vite',
      'Supabase',
      'PostgreSQL',
      'Edge Functions',
      'Web Push',
      'PWA',
    ],
    note: 'The app is private. Its screens here use made-up people and amounts.',
  },
  {
    slug: 'jalvoro',
    name: 'JALVORO',
    category: 'Personal finance',
    filters: ['Finance', 'Web'],
    status: 'Active development',
    kind: 'product',
    tagline: 'Cash flow, commitments and savings in one view',
    overview:
      'JALVORO connects everyday transactions to longer-term plans. Someone reviewing a month of spending can see how it fits alongside savings goals, investments and upcoming payments.',
    problem:
      'A bank balance alone says little about how much is already committed. I wanted to show where the money went, what is still due and how much has been set aside.',
    audience: 'People managing money across multiple accounts',
    architecture:
      'Protected Next.js pages read records through Supabase. PostgreSQL row-level security limits access to the record owner. Recharts plots activity for the selected period, keeping unavailable data distinct from a genuine zero.',
    features: [
      'Accounts, income, expenses and transaction histories',
      'Custom categories and subcategories for detailed spending analysis',
      'Savings goals, investment tracking and outstanding payables',
      'Interactive cash flow charts and period comparisons',
      'Account recovery and responsive light, dark and system themes',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Recharts',
      'Framer Motion',
      'Sentry',
    ],
    repo: `${personal}/jalvoro-platform`,
    planned: 'AI-assisted financial insights are still in development.',
  },
  {
    slug: 'photopro',
    name: 'PhotoPro',
    category: 'Desktop computer vision',
    filters: ['AI', 'Desktop', 'Business'],
    status: 'Implemented',
    kind: 'product',
    tagline: 'An offline ID photo studio for Windows',
    overview:
      'PhotoPro takes a portrait from the camera to a sheet of correctly sized ID photos. The operator can adjust the crop, background and lighting while the image stays on the studio computer.',
    problem:
      'A portrait that looks right on screen can still print at the wrong size. I wanted the operator to control the face position and the final paper layout in one place.',
    audience: 'Photo studios, print shops and documentation centers',
    architecture:
      'A PySide6 desktop interface runs image processing in background threads. OpenCV handles alignment and ONNX Runtime removes backgrounds locally. The layout engine translates physical dimensions into a 300 DPI print grid.',
    features: [
      'Facial landmark detection, eye alignment and automatic cropping',
      'Background replacement with presets or a custom color',
      'Blemish reduction, exposure, contrast, color and sharpening controls',
      'Batch processing, local print history and direct printing',
      'A4 and 4R sheets with cutting guides plus JPEG, PNG and PDF export',
    ],
    stack: [
      'Python',
      'PySide6',
      'Qt',
      'OpenCV',
      'ONNX Runtime',
      'NumPy',
      'Pillow',
      'SQLite',
      'PyInstaller',
    ],
    repo: `${personal}/PhotoPro`,
  },
  {
    slug: 'nexrush',
    name: 'NEXRUSH',
    category: '3D racing game',
    filters: ['Games', 'Web'],
    status: 'In development',
    kind: 'product',
    tagline: 'Drift through the corner. Boost down the straight.',
    overview:
      'In NEXRUSH: Racing Division, drifting and overtaking charge the RUSH meter. Spend it coming out of a hairpin or save the boost for a pass on the final straight.',
    problem:
      'A browser can draw a different number of frames every second. Tying steering and grip to those frames would make the same car handle differently from one device to the next.',
    audience: 'Arcade racing fans on desktop and mobile',
    architecture:
      'The TypeScript simulation advances in fixed 1/60-second steps, independently of the Babylon.js renderer. Web Audio synthesizes engine pitch, gear changes and tire slip from the race state.',
    features: [
      'Five vehicles with distinct handling, from a drift tuner to an electric hypercar',
      'Three circuits across Neon Metropolis, Sunset Coast and Red Rock',
      'AI opponents with Rookie, Pro and Legend difficulty levels',
      'Keyboard, gamepad and touchscreen controls',
      'An installable web app with offline play',
    ],
    stack: [
      'Babylon.js',
      'WebGL',
      'React',
      'TypeScript',
      'Vite',
      'Web Audio API',
      'Workbox',
      'Vitest',
    ],
    repo: `${personal}/NEXRUSH`,
    planned: 'The race session layer leaves room for online multiplayer in a future version.',
  },
  {
    slug: 'hisaab',
    name: 'Hisaab',
    category: 'Android finance',
    filters: ['Finance', 'Mobile'],
    status: 'Android alpha',
    kind: 'product',
    tagline: 'What I have, what I owe and what’s due next',
    overview:
      'Hisaab is a private money tracker for Android. It puts personal loans, bill reminders and monthly budgets next to everyday cash and bank balances.',
    problem:
      'A friend repays part of a loan. The amount in your account changes and so does the amount your friend owes. Recording one payment should keep both histories in step.',
    audience: 'People tracking personal spending, debts and repayments',
    architecture:
      'Flutter and Riverpod drive the interface. Drift manages local SQLite records, with amounts stored as integers for exact arithmetic. Local storage and portable backups are encrypted.',
    features: [
      'Cash, bank, savings and investment accounts with balance corrections',
      'Income, expenses, transfers and linked transaction histories',
      'Lending, borrowing and partial or full repayments',
      'Local payment reminders, bills and monthly category budgets',
      'Hidden amounts, light and dark themes, and a separate demo mode',
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'Drift', 'Supabase', 'Flutter Secure Storage'],
    repo: `${personal}/Hisaab`,
    download: `${personal}/Hisaab/releases`,
    note: 'Use sample data for testing. The public alpha may have fewer features than the development build.',
    planned: 'Connected sign-in and financial synchronization are still in progress.',
  },
  {
    slug: 'veyron',
    name: 'VEYRON',
    category: 'Workforce operations',
    filters: ['Business', 'Finance', 'Web'],
    status: 'Private application',
    kind: 'product',
    tagline: 'Payroll from the department to the final payment',
    overview:
      'VEYRON connects a person’s employment history to attendance, salary changes and payment reconciliation. It gives each department a way to account for its share of the monthly payroll.',
    problem:
      'Recording attendance, changing a salary and reconciling a payment carry different responsibilities. One broad level of access would give each person more control than they need.',
    audience: 'HR, departmental administrators and finance teams',
    architecture:
      'The React interface supports a hosted Supabase and PostgreSQL setup or an independent local installation with Node.js, Express and SQLite. Permissions apply to individual modules and actions.',
    features: [
      'Employee directory, employment history, leave and attendance',
      'Increments, bonuses, loans and salary advances',
      'Department allocations, consolidated payroll and payment reconciliation',
      'Supporting documents, dashboards, Excel exchange and PDF payslips',
      'Multi-factor authentication and encrypted recovery',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express',
      'PostgreSQL',
      'SQLite',
      'Supabase',
      'Apache ECharts',
      'PDF-lib',
      'Playwright',
    ],
  },
  {
    slug: 'hisaab-v2',
    name: 'Hisaab V2',
    category: 'Mobile-first web app',
    filters: ['Finance', 'Mobile', 'Web'],
    status: 'Active development',
    kind: 'product',
    tagline: 'A web edition of Hisaab with a safer way to restore data',
    overview:
      'I rebuilt Hisaab for the web around the people you exchange money with. Each person has a history showing how the balance between you changed over time.',
    problem:
      'Restoring a backup can overwrite a newer record. The app validates the file, keeps the previous copy and pauses sync so the user can review the change.',
    audience: 'People tracking shared expenses and personal accounts',
    architecture:
      'A TypeScript module calculates balances in integer paisa independently of the React interface. The web app stores data locally, with a normalized PostgreSQL schema and revision checks for opt-in sync.',
    features: [
      'A redesigned dashboard for money owed in both directions',
      'Personal histories, multiple accounts, transfers and spending records',
      'A separate demo and validated backups with recovery copies',
      'Automated tests for financial rules and database changes',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Vitest', 'PWA'],
    repo: `${personal}/Hisaab-V2`,
    note: 'Development currently focuses on local use. The cloud sync foundation is still being tested.',
  },
  {
    slug: 'precision-studio',
    name: 'Precision Studio',
    category: 'Document design',
    filters: ['Web'],
    status: 'Active development',
    kind: 'product',
    tagline: 'A CV editor built around the printed page',
    overview:
      'Precision Studio separates the information in a CV from the template that presents it. A job seeker can preview a design, create a document and refine the layout as the content changes.',
    problem:
      'Adding a line of work experience can push a heading onto the next page. A preview has to account for paper size and page breaks before someone exports a document.',
    audience: 'Job seekers preparing several versions of a CV',
    architecture:
      'The Next.js editor passes structured content to a layout engine that calculates pagination for A4 and US Letter. Document revisions and autosave coordination form the basis for Supabase persistence.',
    features: [
      'A searchable CV library and reusable template gallery',
      'Zoomable previews that leave existing documents untouched',
      'Structured editing and page layout controls',
      'PDF, JPEG and editable DOCX export implementations',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Puppeteer',
      'pnpm',
      'Playwright',
    ],
  },
  {
    slug: 'typenow',
    name: 'TypeNow',
    category: 'Typing education',
    filters: ['Web'],
    status: 'Implemented',
    kind: 'product',
    tagline: 'Touch-typing practice that adapts to each key',
    overview:
      'TypeNow lets a learner start with the home row or jump straight into a 30-second test. The next practice session can focus on the keys that caused trouble.',
    problem:
      'A single speed score hides the difference between a slow key and an inaccurate one. Per-key history gives learners a specific place to practice.',
    audience: 'Beginners and typists working on accuracy or speed',
    architecture:
      'The typing engine uses modular language packs, starting with English. Versioned IndexedDB records preserve lessons, test results and per-key statistics in the browser without requiring an account.',
    features: [
      'Structured touch-typing lessons and adaptive drills',
      'Timed tests and word-count challenges with speed and accuracy feedback',
      'Progress history with JSON export and import',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'IndexedDB', 'Playwright', 'Node.js'],
    repo: `${personal}/Typenow`,
  },
  {
    slug: 'yaqoob-enterprises',
    name: 'Yaqoob Enterprises',
    category: 'Business website & CMS',
    filters: ['Business', 'Web'],
    status: 'Business website',
    kind: 'product',
    tagline: 'A digital storefront for my printing business',
    overview:
      'I built the Yaqoob Enterprises website around questions customers ask before visiting the shop. They can check opening hours, estimate a print job and send a service-specific WhatsApp inquiry.',
    problem:
      'Listing a price in several places makes it easy to quote two amounts for the same job. A single rate list now feeds the service pages, calculator and full price list.',
    audience: 'Printing and documentation customers in Karachi and the team running the shop',
    architecture:
      'Next.js serves the public site and checks staff access on the server. Supabase manages service information, authentication and gallery storage. The opening indicator uses Karachi local time.',
    features: [
      'Responsive service pages with live availability and a pricing calculator',
      'WhatsApp requests that carry the selected service into the conversation',
      'Admin tools for categories, coverage, gallery images and announcements',
      'Page view and contact interaction analytics',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Supabase Storage',
      'Vercel',
    ],
    repo: `${business}/Yaqoob-Enterprises`,
    live: 'https://yaqoob-enterprises.vercel.app/',
  },
  {
    slug: 'jalvoro-os',
    name: 'Jalvoro OS',
    category: 'Android systems',
    filters: ['Systems', 'Mobile', 'Research'],
    status: 'Research prototype',
    kind: 'prototype',
    tagline: 'Three experiments in a privacy-conscious Android interface',
    overview:
      'I’m exploring how much of the Android experience can be customized through three focused prototypes. A launcher, settings hub and control center share a visual language and work within Android permissions.',
    problem:
      'A launcher needs to find apps to open, but broad access to installed packages can reveal more than it needs. This prototype limits discovery to launchable apps.',
    audience: 'Android developers exploring custom system experiences',
    architecture:
      'Soong modules and an AOSP package definition group the prototypes for build preparation. Settings and Control Center route users to Android’s own settings screens for system changes.',
    features: [
      'Live app search and a grid that reflows when the screen rotates',
      'Settings and Control Center entry points for Android controls',
      'Day and night resources, localized strings and build preparation scripts',
    ],
    stack: ['AOSP', 'Android SDK', 'Soong Build System', 'Linux', 'Bash', 'Python'],
    repo: `${personal}/jalvoro_os`,
    note: 'A complete bootable operating system has yet to be built and verified.',
    planned:
      'The first target is a virtual device. Custom SystemUI, deeper privacy controls, on-device AI and physical device support are longer-term research goals.',
  },
  {
    slug: 'aqvora-plus',
    name: 'AQVORA Plus',
    category: 'Accounting systems',
    filters: ['Business', 'Finance', 'Systems', 'Research'],
    status: 'Engineering prototype',
    kind: 'prototype',
    tagline: 'Testing the accounting rules behind a dealership',
    overview:
      'I started an independent dealership management project with the journal engine. This small prototype checks whether sample entries balance and shows the resulting trial balance.',
    problem:
      'A correction should preserve the original transaction. The engine appends a reversing entry so both the mistake and its correction remain visible.',
    audience: 'Developers modeling dealership accounting workflows',
    architecture:
      'A standalone JavaScript module treats money as integer paisa. Node.js tests exercise the double-entry rules without a web interface or database.',
    features: [
      'Validation of balanced debits and credits',
      'Trial balances calculated from journal entries',
      'Append-only reversals with automated accounting tests',
    ],
    stack: ['JavaScript', 'Node.js', 'Modular accounting architecture'],
    repo: `${personal}/AQVORA-Plus`,
    note: 'The current scope is a demonstration engine for sample data.',
    planned:
      'Future modules cover vehicle sales, workshop jobs, parts, procurement, receivables, payables, bank reconciliation, CRM and reporting.',
  },
  {
    slug: 'my-shop',
    name: 'My Shop',
    category: 'Retail point of sale',
    filters: ['Business', 'Finance', 'Web'],
    status: 'Early application',
    kind: 'product',
    tagline: 'One sale updates the till, stock and ledger',
    overview:
      'My Shop is a lightweight point of sale for service counters. Select a service, set the quantity and choose cash or bank. The dashboard reflects the completed sale.',
    problem:
      'A photocopy is a service, but each copy uses paper. Linking a service to its supplies lets the shop track stock while recording the sale.',
    audience: 'Small retail businesses and print shop operators',
    architecture:
      'A Next.js application on Node.js stores transactions in SQLite. Completing a sale records the payment, deducts linked inventory and writes the matching cash or bank ledger entry.',
    features: [
      'Single-account sign-in and a daily sales dashboard',
      'Service-based checkout with automatic inventory deductions',
      'Cash and bank balances, recent transaction history and low-stock alerts',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'SQLite', 'Node.js', 'Recharts'],
    planned: 'Separate stock management, expense entry and receipt tools are planned.',
  },
  {
    slug: 'jalvoro-mobile',
    name: 'Jalvoro Mobile',
    category: 'Cross-platform mobile',
    filters: ['Mobile', 'Finance'],
    status: 'Application foundation',
    kind: 'prototype',
    tagline: 'The native foundation for JALVORO on iOS and Android',
    overview:
      'This companion project lays the groundwork for bringing JALVORO to phones. The current scope covers navigation, authentication and how the app remembers a session.',
    problem:
      'Someone returning to a finance app needs a predictable sign-in state. A phone can suspend the app long enough for a session to expire.',
    audience: 'Future JALVORO users on Android and iOS',
    architecture:
      'React Native and Expo Router provide shared navigation across both platforms. Supabase handles authentication and session refresh, while TanStack Query coordinates cached data.',
    features: [
      'Native navigation with shared TypeScript code',
      'Secure session storage and automatic refresh',
      'Authentication state, query caching and a light and dark theme foundation',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Supabase', 'TanStack Query'],
  },
  {
    slug: 'nexora',
    name: 'Nexora',
    category: 'Retail software',
    filters: ['Business', 'Finance', 'Web', 'Research'],
    status: 'Upcoming concept',
    kind: 'concept',
    tagline: 'A proposed point of sale for print and stationery shops',
    overview:
      'Nexora is an idea for a shared retail platform. The aim is to let a small team handle checkout, supplies and accounts across several businesses.',
    problem:
      'Selling a notebook changes stock by one item. Printing a booklet can consume several supplies. I want to explore how both transactions could fit into the same checkout.',
    audience: 'Print shops, stationery stores and small retailers',
    architecture:
      'The proposed design pairs an installable React app with Supabase and PostgreSQL. A local queue would hold sales during connection drops, with separate records and permissions for each business.',
    features: [
      'Checkout and stock tracking for retail items and services',
      'Sales, expenses, accounting and financial reports',
      'Staff permissions across businesses and offline transaction handling',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Cloudflare', 'PWA'],
    note: 'Nothing is built yet. Every feature and technology here is a proposal.',
  },
  {
    slug: 'paypulse-db-review',
    name: 'PayPulse Database Engineering & Review',
    category: 'Database testing',
    filters: ['Systems', 'Research', 'Other'],
    status: 'Private engineering support',
    kind: 'support',
    tagline: 'An isolated environment for reviewing database changes',
    overview:
      'This private engineering repository supports PayPulse. It gives database changes a separate place for testing and review.',
    problem:
      'A payroll migration can affect both the structure of a record and who can read it. Both questions need an answer before a change reaches a live system.',
    audience: 'Engineers reviewing payroll database changes',
    architecture:
      'The review environment isolates PostgreSQL experiments from the business application. Controlled CI checks support Supabase migration validation and access reviews.',
    features: [
      'Isolated database tests and migration checks',
      'Security verification and controlled CI experiments',
    ],
    stack: ['PostgreSQL', 'Supabase', 'Continuous integration'],
  },
  {
    slug: 'github-profile',
    name: 'Personal GitHub Profile',
    category: 'Developer profile',
    filters: ['Other'],
    status: 'Profile README',
    kind: 'profile',
    tagline: 'A starting point for exploring my repositories',
    overview:
      'My GitHub profile introduces the business problems I enjoy working on and points readers to a selection of my projects.',
    problem:
      'A list of repository names gives little context about the person behind them. A short introduction lets visitors choose where to start.',
    audience: 'Developers, collaborators and hiring teams',
    architecture:
      'GitHub renders a Markdown README from the repository that shares my username. HTML elements organize the project links and technology groups.',
    features: [
      'A personal introduction and learning interests',
      'Featured repositories and a guide to the tools I use',
    ],
    stack: ['GitHub', 'Markdown', 'HTML'],
    repo: `${personal}/maijamalhoon`,
  },
  {
    slug: 'portfolio',
    name: 'Personal Portfolio',
    category: 'Developer portfolio',
    filters: ['Web', 'Other'],
    status: 'Public repository',
    kind: 'product',
    tagline: 'An illustrated portfolio with interactive demos',
    overview:
      'I built this site so you can try a small part of a project before reading about the code. Record a payment, check a payroll step or test your reaction time at the starting line.',
    problem:
      'Source code alone can be difficult to assess, especially for private work. A case study can explain what I built and why while keeping sensitive records private.',
    audience: 'Hiring teams, prospective clients and fellow developers',
    architecture:
      'Next.js builds each project page from a shared TypeScript catalog. Interactive React components run in the browser, so demo data and scores stay on your device.',
    features: [
      'Search and filters across both GitHub accounts',
      'Case studies that distinguish products, prototypes and planned work',
      'Keyboard navigation, light and dark themes and reduced motion support',
      'Automated browser and accessibility checks with Playwright and axe',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'CSS', 'Playwright', 'axe-core'],
    repo: `${personal}/portfolio`,
  },
]
