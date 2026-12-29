// All text on the site lives here. Edit this file, not the components.
import type { ProjectSlug } from './projectExperience.ts'
import type { ConsoleData } from './developerConsole.ts'
// Code snippets live as plain text files so backticks in the code need no escaping.
import splitPaymentCode from './snippets/split-payment.ts.txt?raw'
import settlementCode from './snippets/settlement.ts.txt?raw'
import strikeRuleCode from './snippets/strike-rule.ts.txt?raw'
import strikeTestCode from './snippets/strike-test.ts.txt?raw'

export const site = {
  name: 'Daniel Akindele Ojo',
  shortName: 'Daniel',
  role: 'Full-stack developer',
  location: 'Niger State, Nigeria',
  timezone: 'West Africa Time (WAT, UTC+1)',
  availability: 'Open to remote work and freelance projects',
}

const whatsappMessage = "Hi Daniel, I saw your portfolio and I'd like to talk about a project."

export const links = {
  email: 'ojodanielakindele@gmail.com',
  whatsapp: `https://wa.me/2347046735408?text=${encodeURIComponent(whatsappMessage)}`,
  github: 'https://github.com/akindeleDaniel',
  linkedin: 'https://www.linkedin.com/in/danielojoakindele',
  // Set to '/cv.pdf' once the file is in public/; the button stays hidden while empty.
  cv: '',
  storehatch: 'https://storehatch.app',
  // Paste your Calendly link here; the "Book a call" buttons stay hidden while it is empty.
  calendly: '',
}

export const nav = [
  { label: 'Work', href: '/#projects' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export const header = {
  hireLabel: "Let's talk",
  openMenuLabel: 'Open menu',
  closeMenuLabel: 'Close menu',
}

export const hero = {
  eyebrow: `${site.role} · ${site.location}`,
  title: 'I help early-stage founders turn their ideas into products real people can use.',
  intro:
    'From understanding the problem to launching a working MVP, I handle the technical side so you can focus on building your business.',
  availability: 'Open to remote and freelance work', // short enough for one line on a phone
  subtitle: 'Websites, online stores and booking systems for small businesses.',
  hireLabel: "Let's talk",
  workLabel: 'Explore my work',
  cvLabel: 'Download CV',
  caseStudyLabel: 'See StoreHatch',
  photo: {
    src: '/images/portfolio-image.jpg',
    alt: 'Daniel Akindele Ojo',
    width: 2189,
    height: 1685,
  } as Image,
  initials: 'DA',
  callLabel: 'Book a call',
}

export type Project = {
  slug: ProjectSlug
  name: string
  label?: string
  summary: string
  highlights?: string[]
  tags: string[]
  href: string // internal route or external URL
  liveUrl?: string
  expoBuild?: { label: string; url: string }
  codeUrl?: string
  image?: Image
}

// webp in public/images; width and height stop the page jumping while it loads
export type Image = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  srcSet?: string
}

export const projectsSection = {
  label: 'Work',
  title: 'Selected work',
  intro: 'Live products, client prototypes and concepts I have built.',
}

export const projects: Project[] = [
  {
    slug: 'storehatch',
    name: 'StoreHatch',
    label: 'Live product · Built and run by me',
    summary: 'An online marketplace with seller shops, a shared cart and split payments.',
    highlights: [
      'Paystack and Flutterwave split payments',
      'One cart across many shops',
      'Complaints with automatic strikes',
      '257 automated tests',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Paystack', 'Flutterwave'],
    href: '/work/storehatch',
    liveUrl: 'https://storehatch.app',
    image: {
      src: '/images/storehatch-showcase-1440.webp',
      srcSet:
        '/images/storehatch-showcase-768.webp 768w, /images/storehatch-showcase-1440.webp 1440w',
      alt: 'StoreHatch marketplace shown on a laptop, tablet and phone',
      width: 1440,
      height: 900,
    },
  },
  {
    slug: 'techagrobridge',
    name: 'TechAgroBridge',
    label: 'Client project · Interactive mobile prototype',
    summary:
      'A mobile agricultural prototype connecting farmer records, field reviews, collection and batch traceability.',
    tags: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'Zustand'],
    href: '/?project=techagrobridge#projects',
    expoBuild: {
      label: 'View Expo build',
      url: 'https://expo.dev/accounts/akindeledaniel/projects/techagrobridge/builds/f04d8e79-6ac5-40fb-b40b-8a06188f816f',
    },
    image: {
      src: '/images/techagrobridge-showcase-1440.webp',
      srcSet:
        '/images/techagrobridge-showcase-768.webp 768w, /images/techagrobridge-showcase-1440.webp 1440w',
      alt: 'TechAgroBridge agricultural mobile prototype presented across phone mockups',
      width: 1440,
      height: 1080,
    },
  },
  {
    slug: 'prime-haven',
    name: 'Prime Haven',
    label: 'Self-directed concept project',
    summary:
      'Property discovery, agent workflows and listing reviews for a fictional Nigerian agency.',
    tags: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Cloudinary'],
    href: '/?project=prime-haven#projects',
    liveUrl: 'https://prime-haven-ruddy.vercel.app/',
    codeUrl: 'https://github.com/akindeleDaniel/prime-haven',
    image: {
      src: '/images/prime-haven-showcase-1440.webp',
      srcSet:
        '/images/prime-haven-showcase-768.webp 768w, /images/prime-haven-showcase-1440.webp 1440w',
      alt: 'Prime Haven property discovery website shown on a laptop and phone',
      width: 1440,
      height: 900,
    },
  },
]

export const caseStudyUi = {
  openLabel: 'View case study',
  liveLabel: 'Visit live site',
  closeLabel: 'Close case study',
  loadingLabel: 'Loading case study…',
  loadVideoLabel: 'Load StoreHatch demo video',
  videoSize: 'MP4 · 11.8 MB. Loads only when requested.',
}

// Verified read-only against local prime-haven source at 68fa62b.
// Tests were inspected, not run; no counts or operational outcomes are claimed.
export const primeHaven = {
  tagline: 'Property discovery, listing workflows and inquiry management in one platform.',
  notice:
    'Self-directed concept project for a fictional Nigerian agency. Listings are fictional; this is not commissioned client work or an operating real estate business.',
  sections: [
    {
      title: 'The problem I explored',
      paragraphs: [
        'A property website needs more than a catalogue. Agents need a place to prepare listings, administrators need control over what is published, and inquiries need to reach the right people.',
        'I built Prime Haven to explore those connected workflows, from public property search to the staff tools behind it.',
      ],
    },
    {
      title: 'Property discovery and inquiries',
      paragraphs: [
        'Visitors can filter listings by location, purpose, property type and price, inspect property details, save favourites locally without an account, and send inquiries or viewing requests.',
        'Public queries restrict results to eligible published listings. The inquiry workflow records customer requests and supports staff follow-up rather than treating an email as the only record.',
      ],
    },
    {
      title: 'A controlled listing lifecycle',
      paragraphs: [
        'Agents prepare private drafts and submit properties for review. Administrators approve or reject submissions, while status transitions control publication, offers, closure and archival.',
        'The Express backend checks staff roles and current resource ownership. Version checks help detect stale updates when two people work on the same resource.',
      ],
    },
    {
      title: 'How the system fits together',
      paragraphs: [
        'A Next.js frontend serves the public website and staff portals. Same-origin route handlers forward application requests to an Express API, which owns authorization, validation and business rules.',
        'Prisma connects the API to PostgreSQL. Staff sessions are stored server-side with expiry and revocation. Cloudinary handles authorized image uploads, and Resend supports transactional email.',
      ],
    },
    {
      title: 'Testing and limits',
      paragraphs: [
        'The repository includes backend tests for authentication, public queries, inquiries, draft validation and resource versions, alongside frontend tests for forms and interaction logic.',
        'This portfolio describes the implementation, not a measured business outcome. No agency clients, sales, conversion gains or test-pass counts are claimed.',
      ],
    },
  ],
  stack: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'Prisma',
    'PostgreSQL',
    'Zod',
    'Cloudinary',
    'Resend',
  ],
}

export const services = {
  title: 'A useful product.\nA clear next step.',
  intro:
    'Whether you are testing an idea or improving an existing product, we start with the part that needs to work.',
  items: [
    {
      id: 'mvp',
      name: 'Startup MVPs',
      text: 'Turn a broad idea into a focused first product. Define the essential journey, build it end to end and give people something they can try.',
      outcome: 'A smaller scope, with the important parts connected.',
      illustration: 'An idea becomes a connected, usable product.',
    },
    {
      id: 'web',
      name: 'Web platforms',
      text: 'Connect the public experience to the work behind it: online stores, property discovery, dashboards and the tools your team needs to manage them.',
      outcome: 'An interface for your customers. A workflow for your team.',
      illustration: 'A public website connects to the team workspace behind it.',
    },
    {
      id: 'prototype',
      name: 'Prototypes',
      text: 'Explore a product before committing to a production build. Test navigation, role-based journeys and connected interactions with an interactive prototype.',
      outcome: 'A working conversation about what to build next.',
      illustration:
        'A planned journey connects interface wireframes into an interactive prototype.',
    },
    {
      id: 'mobile',
      name: 'Mobile apps',
      text: 'Build mobile interfaces with React Native and Expo, connecting navigation, forms and application workflows around the way people use their phones.',
      outcome: 'A mobile experience shaped around the task at hand.',
      illustration: 'Connected phone screens demonstrate a complete mobile journey.',
    },
    {
      id: 'integrations',
      name: 'Integrations & automation',
      text: 'Connect payments, notifications and application workflows so the next step does not depend on someone moving information by hand.',
      outcome: 'Connected tools, with clear rules and failure handling.',
      illustration: 'An application event passes through checks and reaches the next tool.',
    },
  ] as const,
  note: 'Scope, cost and delivery are agreed after discovery. You get working previews, clear technical decisions and an agreed handover.',
}

export const workProcess = {
  title: 'Good products take shape.\nOne decision at a time.',
  intro:
    'Explore how the pieces come together. The work starts with understanding the problem, not choosing a framework.',
  illustrationLabel: 'An illustrative product assembled across four development stages',
  example: 'A booking tool',
  exampleNote: 'An illustrative build, not a client project.',
  steps: [
    {
      id: 'understand',
      name: 'Understand',
      text: 'We clarify the problem, the people using the product and what the first version needs to do.',
      output: 'A shared problem and a clear first priority.',
      assembly: 'Start with the person and the job they need to do.',
    },
    {
      id: 'plan',
      name: 'Plan',
      text: 'We map the journey and agree the scope, approach, cost and delivery plan.',
      output: 'An agreed scope, structure and delivery plan.',
      assembly: 'Give the journey a structure before building the interface.',
    },
    {
      id: 'build',
      name: 'Build',
      text: 'I connect the interface, data and rules, sharing working previews for feedback and testing.',
      output: 'A working product to review and test together.',
      assembly: 'Connect the interface, available times and booking action.',
    },
    {
      id: 'launch',
      name: 'Launch',
      text: 'We check the journeys, deploy or hand over the prototype, and agree access, documentation and support.',
      output: 'A checked delivery and a clear handover.',
      assembly: 'Check the complete journey and prepare it for handover.',
    },
  ] as const,
  demo: {
    notes: [
      { heading: 'The person', text: 'Someone booking an appointment.' },
      { heading: 'The friction', text: 'Too much back-and-forth to find a time.' },
      { heading: 'The first journey', text: 'Choose a service. Find a time. Confirm.' },
    ],
    workspace: 'Booking workspace',
    navigation: ['Overview', 'Appointments', 'Services'],
    heading: 'Make room for the next booking.',
    subheading: 'One place for services, available times and confirmations.',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    schedule: 'Available times',
    times: ['09:00', '11:30', '14:00'],
    action: 'Confirm booking',
    confirmation: 'Booking confirmed',
    confirmationNote: 'The selected time is reserved in this illustrative interface.',
    completion: ['Journey checked', 'Access prepared', 'Handover documented'],
    sceneLabels: [
      'Discovery notes',
      'Interface wireframe',
      'Connected interface',
      'Completed product',
    ],
  },
}

export const skillsSection = {
  title: 'Tools I use',
  groups: [
    { name: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Responsive, mobile-first UI'] },
    { name: 'Backend', items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'REST APIs'] },
    {
      name: 'Payments',
      items: ['Paystack', 'Flutterwave', 'Split payments to sellers', 'Webhooks'],
    },
    {
      name: 'Hosting and ops',
      items: ['Cloudflare Pages, DNS and Workers', 'Render', 'ZeptoMail'],
    },
    { name: 'Testing', items: ['Automated tests against a real PostgreSQL database'] },
  ],
}

export const about = {
  title: 'I like understanding\nwhy things work.',
  introduction: `I'm ${site.name}, an IT student and full-stack developer based in ${site.location}.`,
  paragraphs: [
    'I like the questions behind the interface: where a payment ends up, who can change a record, and what happens when an action arrives twice. Building and running StoreHatch taught me to follow those details through the system and test the rules.',
    'With TechAgroBridge, the challenge was making field records, reviews and collection understandable in a mobile prototype. I enjoy turning connected problems into something people can use and discuss.',
  ],
  closing:
    'I am open to remote roles and freelance projects where thoughtful implementation and clear communication matter.',
  photo: hero.photo,
  photoCaption: 'Daniel Akindele Ojo · Niger State, Nigeria',
}

export const contact = {
  label: 'Contact',
  title: 'What are you\nbuilding next?',
  intro:
    'An idea to explore, a product to improve, or a role to talk about. Tell me where you are starting.',
  whatsappLabel: 'Message me on WhatsApp',
  emailLabel: 'Send an email',
  callLabel: 'Book a call',
  timezoneText: `I work remotely from Nigeria, on ${site.timezone}.`,
  closing: 'Every useful product starts with a conversation.',
  items: [
    { label: 'WhatsApp', value: '+234 704 673 5408', href: links.whatsapp },
    { label: 'Email', value: links.email, href: `mailto:${links.email}` },
    { label: 'GitHub', value: 'github.com/akindeleDaniel', href: links.github },
    { label: 'LinkedIn', value: 'linkedin.com/in/danielojoakindele', href: links.linkedin },
  ],
}

export const footer = {
  text: `© ${new Date().getFullYear()} ${site.name}`,
}

export const developerConsole = {
  title: 'Developer console',
  openLabel: 'Open developer console',
  closeLabel: 'Close developer console',
  inputLabel: 'Console command',
  outputLabel: 'Console output',
  runLabel: 'Run',
  prompt: 'daniel@portfolio',
  instructions: 'Enter to run · ↑ / ↓ for history · Escape to close',
  initialization: [
    'Developer console ready.',
    'A small corner of the portfolio. Type help to explore.',
  ],
  commands: {
    help: 'List available commands',
    whoami: 'Meet Daniel',
    projects: 'Explore the three showcased projects',
    stack: 'See the technologies used in my work',
    contact: 'Find a way to get in touch',
    hello: 'Say hello',
    clear: 'Clear the output',
    exit: 'Close the console',
  },
  profile: [about.introduction, site.availability],
  projects: projects.map(({ name, label, summary }) => ({ name, label, summary })),
  stack: [
    ...skillsSection.groups,
    {
      name: 'Also used in showcased projects',
      items: [...new Set(projects.flatMap((project) => project.tags))].filter(
        (name) => !skillsSection.groups.some((group) => group.items.includes(name)),
      ),
    },
  ],
  contacts: contact.items,
  greeting: 'Hello! You found the quiet corner. Pull up a prompt and make yourself at home.',
  unknown: 'Command not found.',
  cleared: 'Console output cleared.',
} satisfies ConsoleData & Record<string, unknown>

export type Snippet = { title: string; note: string; language: string; code: string }

export const storehatch = {
  pageTitle: 'StoreHatch case study',
  name: 'StoreHatch',
  tagline: 'A multi-shop marketplace with split payments, live since November 2026.',
  liveUrl: links.storehatch,
  liveLabel: 'Visit storehatch.app',
  sellUrl: 'https://storehatch.app/sell',
  sellLabel: 'Open a shop (for sellers)',
  privateNote:
    'The code is private, so it is not linked here. Below is a demo, how the system fits together, and a few cleaned-up snippets. I am happy to walk through the real code on a call.',
  callLabel: 'Book a call on WhatsApp',
  callText: 'Want to see how it really works? I am happy to walk through the code on a call.',

  // Add a poster (a still shown before it plays) as public/videos/storehatch-demo-poster.webp and set poster.
  video: {
    src: '/videos/storehatch-demo.mp4',
    caption:
      'A quick tour: shops, one cart across shops, paying one shop at a time, the shopping list, seller and admin tools.',
  } as null | { src: string; poster?: string; caption: string },

  overview: {
    title: 'What it is',
    paragraphs: [
      'StoreHatch lets anyone open an online shop at their own address, shopname.storehatch.app. Buyers can browse many shops and keep one cart across all of them, then check out one shop at a time.',
      'Payments go through Paystack or Flutterwave and are split so each seller is paid straight to their own bank account.',
    ],
  },

  problem: {
    label: 'The problem I wanted to solve',
    title: 'A business should not need a custom website just to get online.',
    text: 'I noticed that many businesses had to pay a web developer to build a website before they could start selling online. For small businesses, that cost and complexity can make going digital feel out of reach. I built StoreHatch to give business owners a simpler way to create an online shop and bring their business to more customers.',
  },

  screenshots: [
    {
      src: '/images/storehatch.webp',
      alt: 'StoreHatch home page with a product search and a shopping list prompt',
      width: 1890,
      height: 643,
      caption: 'Home page: search across every shop, or make a shopping list and compare shops.',
    },
    {
      src: '/images/storehatch-cart.webp',
      alt: 'StoreHatch cart on a phone with items from two shops, each with its own Pay for this order button',
      width: 718,
      height: 1408,
      caption: 'One cart, two shops. Each shop is paid for on its own.',
    },
  ] as Image[],

  features: {
    title: 'What it does',
    items: [
      'Shop for every seller at shopname.storehatch.app',
      'One cart across many shops; checkout one shop at a time',
      'Paystack and Flutterwave split payments to sellers’ banks',
      'Complaints are upheld or rejected; upheld complaints add strikes automatically: 2 strikes warn the seller, 4 block them, and strikes stop counting after 90 days',
      'Seller tools to run their shop',
      'Admin tools to run the marketplace',
      'Shopping list: enter what you need and compare shops',
    ],
  },

  // Check these boxes match the real setup.
  diagram: {
    title: 'How it fits together',
    nodes: [
      { name: 'Buyers and sellers', detail: 'Browser, on shopname.storehatch.app' },
      {
        name: 'Cloudflare',
        detail: 'Pages hosts the React app; DNS and Workers handle the domain and shop addresses',
      },
      { name: 'API on Render', detail: 'Node.js, Express and Prisma' },
      { name: 'PostgreSQL', detail: 'Shops, products, orders, complaints and strikes' },
    ],
    sides: [
      { name: 'Paystack and Flutterwave', detail: 'Checkout and split payments to sellers’ banks' },
      { name: 'ZeptoMail', detail: 'Transactional email' },
    ],
  },

  testing: {
    title: 'Testing',
    text: '257 automated tests run against a real PostgreSQL database, not mocks, so payments, strikes and checkout rules are checked the way they run in production.',
  },

  stack: {
    title: 'Tech',
    items: [
      'React',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Paystack',
      'Flutterwave',
      'Cloudflare Pages, DNS and Workers',
      'Render',
      'ZeptoMail',
    ],
  },

  snippetsTitle: 'A few snippets',
  snippetsIntro:
    'I use Claude Code, an AI coding assistant, to help keep my comments clear and consistent, so each part of the code explains why it works the way it does.',
  // Trimmed from the real code; the files are in src/snippets.
  snippets: [
    {
      title: 'Split payments: each seller paid straight to their bank',
      note: 'Money is handled in kobo, whole numbers, so there are no rounding errors. The shares must add up to exactly what the buyer pays before any charge is made.',
      language: 'ts',
      code: splitPaymentCode,
    },
    {
      title: 'Completing a paid order exactly once',
      note: 'The webhook and the status check can arrive at the same time. A serializable transaction and a conditional update make sure only one of them completes the order, and payments that cannot be completed are flagged for review.',
      language: 'ts',
      code: settlementCode,
    },
    {
      title: 'The strike rule: warn at 2, block at 4',
      note: 'The update only matches a seller who is not blocked yet, so a seller is blocked and emailed exactly once, even if two complaints are upheld at the same moment.',
      language: 'ts',
      code: strikeRuleCode,
    },
    {
      title: 'Testing the strike rule against a real database',
      note: 'One of the 257 tests. It runs against real PostgreSQL and checks the edge cases: old strikes, rejected complaints, and the warning email being sent only once.',
      language: 'ts',
      code: strikeTestCode,
    },
  ] as Snippet[],
}

export const notFound = {
  title: 'Page not found',
  text: 'That page does not exist or has moved.',
  backLabel: 'Back to home',
}
