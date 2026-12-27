// Verified read-only against TechAgroBridge b93faee and its local planning baseline.
// Public summary only: no internal documents, staff identities or seed records.
export const techAgroBridge = {
  tagline: 'From Field to Insight.',
  notice:
    'Client project · Interactive mobile prototype. Built for stakeholder exploration and product validation before MVP development. All programme records and staff accounts are fictional. This is not a production agricultural service.',
  sections: [
    {
      title: 'Requirements discovery and product planning',
      paragraphs: [
        'The starting brief connected farmer registration, field activity, supervisory review and collection. The planning work turned that broad agricultural platform into a bounded prototype: one programme, one collection point and connected crop and poultry workflows.',
        'The UX and architecture specifications separated the future MVP from what could be demonstrated locally. The prototype focuses on maize, cassava and eggs; marketplace features, payments and predictive advice sit outside its scope. Real authentication, server sync and production exports remain future work.',
      ],
    },
    {
      title: 'UX around four working roles',
      paragraphs: [
        'Field Officers register assigned farmers and capture visits and outputs. Supervisors review submissions and investigate possible duplicates. Collection Receivers record deliveries and reconcile batches. Programme Managers inspect programme summaries, return batches or close them after checks.',
        'Shared records connect those workspaces while preserving role-specific navigation, filters and draft context. Forms provide validation and recovery, and the interface distinguishes declared, reviewed, received and accepted quantities instead of presenting them as interchangeable totals.',
        'Authentication is simulated through credential-free account selection. The chosen fictional account is saved locally. Route and domain checks demonstrate role boundaries on the same device; they do not provide production identity verification or server-enforced access control.',
      ],
    },
    {
      title: 'A registry built around relationships',
      paragraphs: [
        'Farmer enrolment follows eligibility and authorisation, personal details and farming classification. Possible duplicates enter a supervisor investigation rather than being merged automatically. Drafts can be retained while registration is completed.',
        'A farmer links to farms, production units and production cycles. Field visits and output declarations belong to a cycle, with versioned review and correction history. That shared structure lets crop and poultry workflows retain their own measurements without losing the source of a record.',
      ],
    },
    {
      title: 'Collection, batch management and traceability',
      paragraphs: [
        'Collection receipts distinguish the declared output from quantities physically received, accepted and rejected. A Collection Receiver allocates compatible whole receipts to a batch and records the physical quantity for reconciliation. Local rules guard against duplicate allocation and invalid quantities.',
        'Programme Managers can return a reconciled batch with a reason or close it after the required checks. Closure retains a source snapshot. The interactive trace follows allocations through receipts, output versions, production cycles, units, farms and farmers, preserving the difference between original and effective source versions.',
      ],
    },
    {
      title: 'Architecture and local data',
      paragraphs: [
        'React Native and Expo provide the mobile interface, with Expo Router for file-based navigation. Zustand coordinates session, agricultural records and connectivity. Feature screens call shared TypeScript domain rules rather than duplicating calculations in each workspace.',
        'AsyncStorage saves versioned snapshots on the device. Zod validates restored structures, with additional checks for record relationships. NativeWind and Tailwind CSS support styling, React Hook Form supports data entry, and React Native Reanimated supports navigation motion.',
      ],
    },
    {
      title: 'Offline capture and simulated sync',
      paragraphs: [
        'Eligible field and collection records can be saved locally while offline. Submitted records enter a durable queue; private drafts remain private. Connectivity detection and explicit online/offline overrides determine when the local simulation may process eligible records in dependency order.',
        '“Synced” means locally shared within this demonstration dataset. The sync service has no network transport: it neither uploads agricultural records nor receives server acknowledgements. Simulated failures retain queued data, and retry and storage-error handling are implemented locally. This is not multi-device synchronisation or a production backup system.',
      ],
    },
    {
      title: 'Testing the connected rules',
      paragraphs: [
        'The repository includes Jest and React Native Testing Library tests for account restoration, registry relationships, review corrections, quantity conversion, receipt allocation, reconciliation, closure and interactive trace inspection.',
        'Other tests exercise persistence, dependency ordering, offline restrictions, simulated sync failure and retry, and overlapping writes. These test sources were inspected for this case study; no claim is made here about a current passing test count, production readiness or measured client outcomes.',
      ],
    },
  ],
}
