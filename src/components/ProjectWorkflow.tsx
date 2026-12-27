import type { ProjectSlug } from '../projectExperience.ts'

// Source: approved checkout content and src/snippets/settlement.ts.txt;
// Prime Haven backend/src/properties/service.ts submission and status transitions.
const workflows = {
  techagrobridge: {
    title: 'From field record to traceable batch',
    steps: [
      [
        'Field Officer',
        'Register a farmer and link a farm, unit and cycle. Submit visits and outputs for local sharing.',
      ],
      [
        'Supervisor',
        'Review shared submissions, query corrections and resolve possible duplicates.',
      ],
      [
        'Collection Receiver',
        'Record receipts, allocate compatible whole receipts and reconcile physical quantities.',
      ],
      [
        'Programme Manager',
        'Check the reconciled batch, close with a source snapshot and inspect its trace.',
      ],
    ],
    note: 'Trace direction: batch → allocation → receipt → output version → cycle → production unit → farm → farmer. This is a local prototype workflow; simulated sync does not transfer records between devices.',
  },
  storehatch: {
    title: 'From cart to paid order',
    steps: [
      ['Build a cart', 'Items can come from multiple shops.'],
      ['Check out one shop', 'Paystack or Flutterwave handles payment and split settlement.'],
      ['Verify payment', 'Provider notifications and status checks reach the completion workflow.'],
      [
        'Complete once',
        'A transaction updates stock and orders; only the settling call queues the receipt.',
      ],
    ],
    note: 'Concurrent completion calls are guarded. A verified payment that cannot be completed is recorded for review.',
  },
  'prime-haven': {
    title: 'From private draft to public listing',
    steps: [
      ['Private draft', 'An agent prepares the property and its images.'],
      ['Submit for review', 'The backend validates the submission.'],
      ['Administrator review', 'Approve for publication, or return to draft with a reason.'],
      [
        'Public discovery',
        'Eligible published listings appear in public queries and can receive inquiries.',
      ],
    ],
    note: 'A returned submission goes back to draft. Backend role, ownership and version checks govern changes; this shows the publication path, not every listing state.',
  },
} as const

export default function ProjectWorkflow({ slug }: { slug: ProjectSlug }) {
  const workflow = workflows[slug]
  return (
    <figure className="case-workflow">
      <figcaption>{workflow.title}</figcaption>
      <ol>
        {workflow.steps.map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="case-workflow-note">{workflow.note}</p>
    </figure>
  )
}
