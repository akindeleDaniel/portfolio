import type { ProjectSlug } from './projectExperience.ts'
import type { TechnologyName } from './technologies.ts'

export type ArchitectureNode = {
  id: string
  name: string
  technology: string
  responsibility: string
}
export type ArchitectureEdge = { from: string; to: string; label: string }
export type ProjectArchitecture = { nodes: ArchitectureNode[]; edges: ArchitectureEdge[] }

export const caseStudyDetails: Record<
  ProjectSlug,
  {
    purpose: string
    role: string
    technologies: TechnologyName[]
    architecture: ProjectArchitecture
  }
> = {
  techagrobridge: {
    purpose:
      'Connect field records to the collection decisions and traceability behind an agricultural programme.',
    role: 'Developer · requirements analysis, product planning, UX and mobile prototype implementation',
    technologies: [
      'React Native',
      'React',
      'TypeScript',
      'Expo',
      'Expo Router',
      'Tailwind CSS',
      'Zod',
      'Jest',
      'React Native Testing Library',
    ],
    architecture: {
      nodes: [
        {
          id: 'mobile',
          name: 'Role workspaces',
          technology: 'React Native · Expo',
          responsibility:
            'Field officers, supervisors, collection receivers and programme managers explore connected workflows using fictional records on one device.',
        },
        {
          id: 'routes',
          name: 'Navigation',
          technology: 'Expo Router',
          responsibility:
            'File-based routes separate role workspaces. Selecting an account restores a local demonstration session; it is not real authentication.',
        },
        {
          id: 'state',
          name: 'Application state',
          technology: 'Zustand',
          responsibility:
            'Session, agriculture and connectivity stores coordinate local state. Agriculture commands check the active account, apply domain rules and persist changes.',
        },
        {
          id: 'rules',
          name: 'Domain rules',
          technology: 'TypeScript',
          responsibility:
            'Pure functions govern registry relationships, review versions, receipts, whole-receipt allocations, reconciliation and closure. These are local role checks, not server-enforced authorization.',
        },
        {
          id: 'storage',
          name: 'Local snapshots',
          technology: 'Zod · AsyncStorage',
          responsibility:
            'Versioned snapshots persist on the device. Zod and relationship checks validate restored data. There is no production database or backend.',
        },
        {
          id: 'sync',
          name: 'Simulated sync',
          technology: 'TypeScript',
          responsibility:
            'A dependency-ordered queue changes local sharing status, with connectivity overrides, failure simulation and retry. It has no network transport and sends no agricultural records to a server.',
        },
      ],
      edges: [
        { from: 'mobile', to: 'routes', label: 'Open a role workspace' },
        { from: 'routes', to: 'state', label: 'Read local session and records' },
        { from: 'state', to: 'rules', label: 'Validate and apply commands' },
        { from: 'state', to: 'storage', label: 'Save and restore snapshots' },
        { from: 'state', to: 'sync', label: 'Process eligible queued records locally' },
        { from: 'sync', to: 'storage', label: 'Persist local sharing status' },
      ],
    },
  },
  storehatch: {
    purpose: 'Give sellers a shop of their own, with a marketplace around them.',
    role: 'Creator · full-stack development and product operations',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Cloudflare',
      'Render',
    ],
    architecture: {
      nodes: [
        {
          id: 'browser',
          name: 'Buyers & sellers',
          technology: 'Browser',
          responsibility:
            'People browse shops, build a cart across sellers and check out one shop at a time. Each shop has its own shopname.storehatch.app address.',
        },
        {
          id: 'edge',
          name: 'Web & shop routing',
          technology: 'Cloudflare',
          responsibility:
            'Pages hosts the React application. DNS and Workers handle the main domain and individual shop addresses.',
        },
        {
          id: 'api',
          name: 'Application API',
          technology: 'Express · Render',
          responsibility:
            'The Node.js API owns marketplace workflows: shops, products, checkout, complaints and strikes. Prisma connects it to PostgreSQL.',
        },
        {
          id: 'database',
          name: 'Persistent data',
          technology: 'PostgreSQL · Prisma',
          responsibility:
            'Stores shops, products, orders, complaints and strikes. Transactional updates protect order completion and concurrent strike decisions.',
        },
        {
          id: 'payments',
          name: 'Checkout & settlement',
          technology: 'Paystack · Flutterwave',
          responsibility:
            'Payment providers handle checkout and split settlement to seller bank accounts. Provider notifications and status checks feed the order-completion workflow.',
        },
        {
          id: 'email',
          name: 'Transactional email',
          technology: 'ZeptoMail',
          responsibility:
            'Delivers transactional messages, including notifications associated with marketplace workflows.',
        },
      ],
      edges: [
        { from: 'browser', to: 'edge', label: 'Load the storefront' },
        { from: 'edge', to: 'api', label: 'Application requests' },
        { from: 'api', to: 'database', label: 'Validated reads & transactions' },
        { from: 'api', to: 'payments', label: 'Checkout, notifications & status checks' },
        { from: 'api', to: 'email', label: 'Transactional messages' },
      ],
    },
  },
  'prime-haven': {
    purpose: 'Connect property discovery with the work that makes a listing ready to publish.',
    role: 'Creator · full-stack development of a self-directed concept',
    technologies: [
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
    architecture: {
      nodes: [
        {
          id: 'browser',
          name: 'Visitors & staff',
          technology: 'Browser',
          responsibility:
            'Visitors discover fictional properties and send inquiries. Agents and administrators use authenticated portals to manage listings and follow-up.',
        },
        {
          id: 'web',
          name: 'Website & BFF',
          technology: 'Next.js',
          responsibility:
            'Serves the public website and staff portals. Same-origin route handlers forward application API requests to the Express backend.',
        },
        {
          id: 'api',
          name: 'Business rules',
          technology: 'Express · Zod',
          responsibility:
            'Independently validates input, authenticates staff and checks current roles and ownership. It controls publication, inquiries and upload authorization.',
        },
        {
          id: 'database',
          name: 'Data & sessions',
          technology: 'PostgreSQL · Prisma',
          responsibility:
            'Persists properties, inquiries and server-side staff sessions. Expiry, revocation and resource-version checks support controlled staff workflows.',
        },
        {
          id: 'images',
          name: 'Property images',
          technology: 'Cloudinary',
          responsibility:
            'Accepts authorized signed browser uploads. The API owns upload authorization, verification and finalization; this is a narrow exception to the BFF request path.',
        },
        {
          id: 'email',
          name: 'Transactional email',
          technology: 'Resend',
          responsibility:
            'Supports transactional email and inquiry notifications. Inquiries remain database records rather than depending on email as their only record.',
        },
      ],
      edges: [
        { from: 'browser', to: 'web', label: 'Pages & same-origin requests' },
        { from: 'web', to: 'api', label: 'Forward application requests' },
        { from: 'api', to: 'database', label: 'Authorized reads & transactions' },
        { from: 'api', to: 'images', label: 'Authorize, verify & finalize images' },
        { from: 'browser', to: 'images', label: 'Authorized signed upload' },
        { from: 'api', to: 'email', label: 'Transactional notifications' },
      ],
    },
  },
}

export function readingProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const range = scrollHeight - clientHeight
  return range > 0 ? Math.min(100, Math.max(0, (scrollTop / range) * 100)) : 0
}
