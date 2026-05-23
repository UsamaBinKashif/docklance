import { DocumentType } from '@repo/shared';

export type DocStatus =
  | 'draft'
  | 'sent'
  | 'open'
  | 'paid'
  | 'past_due'
  | 'signed'
  | 'accepted'
  | 'expired';

export type ClientStatus = 'active' | 'lead' | 'archived';

export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  status: ClientStatus;
  avatarInitials: string;
  totalInvoiced: number;
  activeDocs: number;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

/** Post-work bill — IRS/client AP fields (invoice #, due date, tax ID, line items) */
export interface InvoiceFields {
  contractReference: string;
  lineItems: LineItem[];
  taxRatePercent: number;
  paymentTerms: string;
  paymentInstructions: string;
  lateFeePolicy: string;
  taxIdentifier: string;
  footerNotes: string;
}

/** Non-binding quote — validity, assumptions, exclusions, deposit */
export interface EstimateFields {
  projectReference: string;
  lineItems: LineItem[];
  validityNote: string;
  assumptions: string;
  exclusions: string;
  depositTerms: string;
}

/** Sales pitch — problem, approach, deliverables, timeline, investment */
export interface ProposalFields {
  problemStatement: string;
  approach: string;
  deliverables: string;
  timelinePhases: string;
  pricingLineItems: LineItem[];
  investmentSummary: string;
  whyYou: string;
  nextSteps: string;
  termsRevisions: string;
}

/** Binding contract — services, compensation, IP, legal clauses */
export interface AgreementFields {
  servicesDescription: string;
  compensationType: string;
  rateOrFee: string;
  paymentSchedule: string;
  ipOwnership: string;
  confidentiality: string;
  terminationNotice: string;
  governingLaw: string;
  liabilityLimit: string;
}

/** Client kickoff — checklist, SOW, billing workflow (no pricing table) */
export interface OnboardingFields {
  kickoffDate: string;
  billingContact: string;
  invoicingProcess: string;
  poRequired: string;
  checklist: string;
  sowDeliverables: string;
  acceptanceCriteria: string;
  accessRequirements: string;
  internalNotes: string;
}

interface DocumentBase {
  id: string;
  clientId: string;
  title: string;
  number: string;
  status: DocStatus;
  amount: number;
  issuedAt: string;
  dueAt?: string;
  updatedAt: string;
}

export type DocumentRecord =
  | (DocumentBase & { type: typeof DocumentType.INVOICE; fields: InvoiceFields })
  | (DocumentBase & { type: typeof DocumentType.ESTIMATE; fields: EstimateFields })
  | (DocumentBase & { type: typeof DocumentType.PROPOSAL; fields: ProposalFields })
  | (DocumentBase & { type: typeof DocumentType.AGREEMENT; fields: AgreementFields })
  | (DocumentBase & {
      type: typeof DocumentType.ONBOARDING;
      fields: OnboardingFields;
    });

export interface DashboardMetrics {
  totalInvoiced: number;
  pendingEstimates: number;
  activeClients: number;
  draftsCount: number;
}
