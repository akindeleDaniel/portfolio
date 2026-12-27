import type { ProjectSlug } from './projectExperience.ts'
import type { TechnologyName } from './technologies.ts'

type Tool = {
  name: string
  logo?: TechnologyName
  purpose: string
  usage: string
  projects: ProjectSlug[]
  related: { name: string; reason: string }[]
}
type Category = { name: string; context: string; tools: Tool[] }

// Project associations follow the verified case studies in content.ts and
// caseStudyContent.ts. StoreHatch testing refers to the documented snapshot.
export const engineeringCategories: Category[] = [
  {
    name: 'Frontend',
    context: 'Responsive interfaces, with React and Next.js chosen around the project.',
    tools: [
      {
        name: 'React',
        logo: 'React',
        purpose: 'Build interfaces from reusable components and state.',
        usage:
          'I use React for StoreHatch’s storefront and seller tools, within Next.js for Prime Haven, and through React Native for TechAgroBridge’s mobile prototype. The requirements determine the application setup.',
        projects: ['storehatch', 'prime-haven', 'techagrobridge'],
        related: [
          { name: 'Next.js', reason: 'Builds on React for the public website and staff portals.' },
          { name: 'Vite', reason: 'Builds the standalone StoreHatch frontend.' },
          { name: 'TypeScript', reason: 'Types component props and application data.' },
        ],
      },
      {
        name: 'Next.js',
        logo: 'Next.js',
        purpose: 'Combine a React interface with website routing and server functionality.',
        usage:
          'In Prime Haven, Next.js serves the public website and staff portals. Same-origin route handlers forward application requests to Express. React and Next.js work together; the requirements determine the application setup.',
        projects: ['prime-haven'],
        related: [
          { name: 'React', reason: 'Provides the component model inside Next.js.' },
          {
            name: 'Express',
            reason: 'Owns validation, authorization and business rules behind the route handlers.',
          },
        ],
      },
      {
        name: 'TypeScript',
        logo: 'TypeScript',
        purpose: 'Make data contracts and code intent explicit through types.',
        usage:
          'I use TypeScript across all three projects for interface data, backend contracts and local domain rules. Runtime validation remains a separate responsibility at API and persistence boundaries.',
        projects: ['storehatch', 'prime-haven', 'techagrobridge'],
        related: [
          { name: 'React', reason: 'Types UI props and state.' },
          { name: 'Zod', reason: 'Validates incoming values at runtime in Prime Haven.' },
        ],
      },
      {
        name: 'Vite',
        logo: 'Vite',
        purpose: 'Develop and build a standalone frontend application.',
        usage: 'StoreHatch uses Vite for its React frontend, which is hosted on Cloudflare Pages.',
        projects: ['storehatch'],
        related: [
          { name: 'React', reason: 'The interface built by Vite.' },
          { name: 'Cloudflare', reason: 'Pages hosts the built application.' },
        ],
      },
      {
        name: 'Tailwind CSS',
        logo: 'Tailwind CSS',
        purpose: 'Compose interface styling with utility classes.',
        usage:
          'Prime Haven uses Tailwind CSS in its Next.js frontend. TechAgroBridge uses NativeWind with Tailwind CSS for its React Native interface, drawing on centralized brand and design tokens.',
        projects: ['prime-haven', 'techagrobridge'],
        related: [{ name: 'Next.js', reason: 'The frontend where these styles are used.' }],
      },
    ],
  },
  {
    name: 'Mobile development',
    context: 'Connected mobile workflows in a local, frontend-only client prototype.',
    tools: [
      {
        name: 'React Native',
        logo: 'React Native',
        purpose: 'Build mobile interfaces with React components and native primitives.',
        usage:
          'TechAgroBridge uses React Native for role-specific workspaces, farmer enrolment, collection and interactive batch traceability. It is a client prototype, not a production agricultural service.',
        projects: ['techagrobridge'],
        related: [
          { name: 'Expo', reason: 'Provides the mobile application environment.' },
          { name: 'TypeScript', reason: 'Describes records and domain rules.' },
        ],
      },
      {
        name: 'Expo',
        logo: 'Expo',
        purpose: 'Provide the mobile runtime and application tooling.',
        usage:
          'TechAgroBridge is built with Expo and React Native. Expo Network supplies connectivity signals; those signals gate local simulated sync, not a remote data service.',
        projects: ['techagrobridge'],
        related: [
          { name: 'React Native', reason: 'Renders the mobile interface.' },
          { name: 'Expo Router', reason: 'Organizes file-based role navigation.' },
        ],
      },
      {
        name: 'Expo Router',
        logo: 'Expo Router',
        purpose: 'Organize application screens with file-based routes.',
        usage:
          'Role route groups keep TechAgroBridge navigation thin and delegate work to feature screens. Local account selection demonstrates access boundaries without real authentication.',
        projects: ['techagrobridge'],
        related: [
          { name: 'Expo', reason: 'Runs the routed application.' },
          { name: 'Zustand', reason: 'Supplies the selected local account and shared records.' },
        ],
      },
      {
        name: 'Zustand',
        purpose: 'Coordinate shared state and local application commands.',
        usage:
          'TechAgroBridge separates session, agricultural records and connectivity into Zustand stores. Commands apply domain rules and persist local snapshots; simulated sync never uploads agricultural data.',
        projects: ['techagrobridge'],
        related: [
          {
            name: 'AsyncStorage',
            reason: 'Persists session and programme snapshots on the device.',
          },
          { name: 'TypeScript', reason: 'Types state and commands.' },
        ],
      },
      {
        name: 'AsyncStorage',
        purpose: 'Retain prototype records between application sessions.',
        usage:
          'TechAgroBridge saves versioned snapshots locally, validates them during restoration and handles storage errors. Device storage is not a production database, encrypted vault or remote backup.',
        projects: ['techagrobridge'],
        related: [
          { name: 'Zustand', reason: 'Coordinates hydration and persisted commands.' },
          { name: 'Zod', reason: 'Validates restored snapshot structures.' },
        ],
      },
    ],
  },
  {
    name: 'Backend & data',
    context: 'REST APIs, server-side rules and persistent application data.',
    tools: [
      {
        name: 'Node.js',
        logo: 'Node.js',
        purpose: 'Run the application backend in JavaScript or TypeScript.',
        usage:
          'Both projects use a Node.js backend with Express for application workflows, from marketplace checkout to listing publication.',
        projects: ['storehatch', 'prime-haven'],
        related: [
          { name: 'Express', reason: 'Handles API requests on the Node.js runtime.' },
          { name: 'Render', reason: 'Hosts StoreHatch’s API.' },
        ],
      },
      {
        name: 'Express',
        logo: 'Express',
        purpose: 'Handle HTTP requests and enforce backend business rules.',
        usage:
          'I use Express for REST APIs in both projects. StoreHatch’s API controls marketplace workflows; Prime Haven’s API checks staff roles, ownership and listing transitions independently of the frontend.',
        projects: ['storehatch', 'prime-haven'],
        related: [
          { name: 'Node.js', reason: 'Runs the API.' },
          { name: 'Prisma', reason: 'Connects application workflows to stored data.' },
          { name: 'Zod', reason: 'Validates Prime Haven’s API inputs.' },
        ],
      },
      {
        name: 'Prisma',
        logo: 'Prisma',
        purpose: 'Query relational data and coordinate database transactions.',
        usage:
          'Prisma connects both APIs to PostgreSQL. StoreHatch uses transactional updates for order completion; Prime Haven persists properties, inquiries and staff sessions.',
        projects: ['storehatch', 'prime-haven'],
        related: [
          { name: 'PostgreSQL', reason: 'Stores the relational data Prisma queries.' },
          { name: 'Express', reason: 'Owns the rules around those queries and transactions.' },
        ],
      },
      {
        name: 'PostgreSQL',
        logo: 'PostgreSQL',
        purpose: 'Persist relational data with transactional guarantees.',
        usage:
          'StoreHatch stores shops, products, orders and complaint decisions in PostgreSQL. Prime Haven stores listings, inquiries and staff sessions. I also test StoreHatch’s database-dependent rules against a real database.',
        projects: ['storehatch', 'prime-haven'],
        related: [
          { name: 'Prisma', reason: 'Provides the application’s database access.' },
          { name: 'Database testing', reason: 'Checks StoreHatch rules against real PostgreSQL.' },
        ],
      },
      {
        name: 'Zod',
        logo: 'Zod',
        purpose: 'Validate untrusted input against explicit schemas.',
        usage:
          'Prime Haven uses Zod at the Express API boundary. TechAgroBridge uses Zod to validate restored local snapshots, alongside checks for record relationships.',
        projects: ['prime-haven', 'techagrobridge'],
        related: [
          { name: 'Express', reason: 'Validates requests before applying business rules.' },
          { name: 'TypeScript', reason: 'Complements compile-time types with runtime checks.' },
        ],
      },
    ],
  },
  {
    name: 'Payments',
    context: 'Per-shop checkout, split settlement and verified payment completion.',
    tools: [
      {
        name: 'Paystack',
        purpose: 'Process checkout payments and split settlement.',
        usage:
          'StoreHatch supports Paystack checkout and splits payments so sellers are paid to their bank accounts. Money is represented in kobo and shares are checked before charging.',
        projects: ['storehatch'],
        related: [
          { name: 'Webhooks', reason: 'Provider notifications feed the completion workflow.' },
          { name: 'PostgreSQL', reason: 'Transactional updates guard order completion.' },
        ],
      },
      {
        name: 'Flutterwave',
        purpose: 'Provide another checkout and split-payment integration.',
        usage:
          'StoreHatch also supports Flutterwave for per-shop checkout and settlement to sellers’ bank accounts.',
        projects: ['storehatch'],
        related: [
          { name: 'Webhooks', reason: 'Notifications and status checks feed payment completion.' },
          { name: 'PostgreSQL', reason: 'Stores and completes orders transactionally.' },
        ],
      },
      {
        name: 'Webhooks',
        purpose: 'Receive provider notifications about payment events.',
        usage:
          'In StoreHatch, verified provider notifications and status checks share an order-completion workflow. A serializable transaction and conditional update guard concurrent completion attempts.',
        projects: ['storehatch'],
        related: [
          { name: 'Paystack', reason: 'A supported payment provider.' },
          { name: 'Flutterwave', reason: 'A supported payment provider.' },
          { name: 'Prisma', reason: 'Runs the transaction that protects completion.' },
        ],
      },
    ],
  },
  {
    name: 'Delivery & services',
    context: 'Hosting, shop routing, image delivery and transactional messages.',
    tools: [
      {
        name: 'Cloudflare',
        logo: 'Cloudflare',
        purpose: 'Host the frontend and route requests to shop addresses.',
        usage:
          'StoreHatch uses Pages for the React application, with DNS and Workers handling the main domain and individual shopname.storehatch.app addresses.',
        projects: ['storehatch'],
        related: [
          { name: 'Vite', reason: 'Produces the frontend hosted on Pages.' },
          { name: 'Render', reason: 'Hosts the API used by the application.' },
        ],
      },
      {
        name: 'Render',
        logo: 'Render',
        purpose: 'Host an application backend.',
        usage:
          'StoreHatch’s Node.js and Express API runs on Render, separate from its Cloudflare-hosted frontend.',
        projects: ['storehatch'],
        related: [
          { name: 'Node.js', reason: 'The runtime used by the hosted API.' },
          { name: 'Cloudflare', reason: 'Hosts the frontend that calls the API.' },
        ],
      },
      {
        name: 'Cloudinary',
        logo: 'Cloudinary',
        purpose: 'Handle property image uploads and delivery.',
        usage:
          'Prime Haven uses authorized signed browser uploads. The API authorizes, verifies and finalizes images; the upload itself is a narrow exception to the same-origin API request path.',
        projects: ['prime-haven'],
        related: [
          { name: 'Express', reason: 'Authorizes and finalizes uploads.' },
          { name: 'Next.js', reason: 'Serves the property website and staff interfaces.' },
        ],
      },
      {
        name: 'Resend',
        logo: 'Resend',
        purpose: 'Deliver transactional email.',
        usage:
          'Prime Haven uses Resend for transactional messages and inquiry notifications. Inquiries also remain database records rather than relying on email as the only record.',
        projects: ['prime-haven'],
        related: [
          { name: 'Express', reason: 'Controls the inquiry workflow.' },
          { name: 'PostgreSQL', reason: 'Retains the underlying inquiry records.' },
        ],
      },
      {
        name: 'ZeptoMail',
        purpose: 'Deliver marketplace transactional messages.',
        usage:
          'StoreHatch uses ZeptoMail for transactional email associated with its marketplace workflows.',
        projects: ['storehatch'],
        related: [{ name: 'Express', reason: 'Owns the workflows that produce notifications.' }],
      },
    ],
  },
  {
    name: 'Testing',
    context: 'Check database rules, mobile interactions, local persistence and state transitions.',
    tools: [
      {
        name: 'Jest',
        logo: 'Jest',
        purpose: 'Run automated domain and application tests.',
        usage:
          'TechAgroBridge includes Jest tests for registry rules, review corrections, receipts, batch closure, persistence and simulated sync failure and retry. Test sources were inspected; no current passing count is claimed.',
        projects: ['techagrobridge'],
        related: [
          {
            name: 'React Native Testing Library',
            reason: 'Exercises workspace interactions within the Jest suite.',
          },
          { name: 'Zustand', reason: 'Store tests check persistence and queued state changes.' },
        ],
      },
      {
        name: 'React Native Testing Library',
        logo: 'React Native Testing Library',
        purpose: 'Exercise mobile components through user-facing interactions.',
        usage:
          'TechAgroBridge tests render workspaces and exercise collection, reconciliation, manager closure, trace inspection and dashboard navigation. These are component tests, not proof of production device compatibility.',
        projects: ['techagrobridge'],
        related: [
          { name: 'Jest', reason: 'Runs these component tests.' },
          { name: 'React Native', reason: 'Provides the rendered interface components.' },
        ],
      },
      {
        name: 'Database testing',
        logo: 'PostgreSQL',
        purpose: 'Check database-dependent behavior against real PostgreSQL.',
        usage:
          'StoreHatch’s documented tests cover checkout, payments and strike rules using a real database. The case study includes a sanitized test for strike expiry, rejected complaints and a single warning notification.',
        projects: ['storehatch'],
        related: [
          { name: 'PostgreSQL', reason: 'The real database exercised by the tests.' },
          { name: 'Prisma', reason: 'Runs the queries and transactional updates being checked.' },
          {
            name: 'Webhooks',
            reason: 'Concurrent completion is one of the documented payment concerns.',
          },
        ],
      },
    ],
  },
]

export const engineeringTools = engineeringCategories.flatMap((category) => category.tools)
