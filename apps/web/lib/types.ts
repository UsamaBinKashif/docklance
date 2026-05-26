import type { DocumentType } from '@repo/shared';

/** Lifecycle on the base document row (API + list views). */
export type DocStatus =
  | 'draft'
  | 'sent'
  | 'open'
  | 'paid'
  | 'past_due'
  | 'signed'
  | 'accepted'
  | 'expired'
  | 'rejected';

export type ClientStatus = 'active' | 'lead' | 'archived';
export type ProjectStatus = 'active' | 'completed' | 'archived';
export type PaymentStatus = 'draft' | 'sent' | 'paid' | 'overdue';
export type EstimateApprovalStatus = 'pending' | 'accepted' | 'rejected';
export type ReviewRequestStatus = 'sent' | 'opened' | 'submitted';
export type TemplateVisibility = 'private' | 'public';
export type AiTone = 'formal' | 'friendly' | 'premium';

export interface PartyInfo {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  address?: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface CustomField {
  key: string;
  value: string;
}

export interface DocumentMetadata {
  documentNumber: string;
  currency: string;
  issueDate: string;
  dueDate?: string;
  totalAmount: number;
  logoUrl?: string;
  projectReference?: string;
  purchaseOrderNumber?: string;
  customFields?: CustomField[];
}

export interface DocumentBase {
  id: string;
  type: DocumentType;
  title: string;
  senderId: string;
  recipientId: string;
  businessId: string;
  projectId?: string;
  status: DocStatus;
  createdAt: string;
  updatedAt: string;
  metadata: DocumentMetadata;
}

/** Multiple brands per freelancer (Fluid, Zysotec, …). */
export interface Business {
  id: string;
  ownerId: string;
  name: string;
  legalName?: string;
  logoUrl?: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  taxId?: string;
  defaultCurrency: string;
  paymentInstructions?: string;
  isDefault: boolean;
}

export interface Project {
  id: string;
  businessId: string;
  clientId: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  address?: string;
  status: ClientStatus;
  avatarInitials: string;
  totalInvoiced: number;
  activeDocs: number;
}

export interface ContractParty {
  role: 'freelancer' | 'client';
  name: string;
  email: string;
  company?: string;
  signedAt?: string;
}

export interface ContractSignature {
  partyRole: 'freelancer' | 'client';
  signedAt?: string;
  signatureLabel: string;
}

export interface Milestone {
  id: string;
  title: string;
  dueDate?: string;
  amount?: number;
}

export interface InvoiceContent {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  sender: PartyInfo;
  recipient: PartyInfo;
  lineItems: LineItem[];
  totalAmount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  taxRate?: number;
  discount?: number;
  notes?: string;
  footerMessage?: string;
  paymentInstructions?: string;
  lateFeePolicy?: string;
  logoUrl?: string;
  projectReference?: string;
  purchaseOrderNumber?: string;
  customFields?: CustomField[];
}

export interface EstimateContent {
  estimateNumber: string;
  issueDate: string;
  sender: PartyInfo;
  recipient: PartyInfo;
  lineItems: LineItem[];
  estimatedTotal: number;
  currency: string;
  validityPeriod: string;
  discount?: number;
  taxEstimate?: number;
  assumptions?: string;
  exclusions?: string;
  timelineEstimate?: string;
  approvalStatus?: EstimateApprovalStatus;
  notes?: string;
  signatureBlock?: string;
}

export interface AgreementContent {
  contractTitle: string;
  parties: ContractParty[];
  effectiveDate: string;
  scopeOfWork: string;
  paymentTerms: string;
  deliverables: string;
  revisionPolicy: string;
  terminationClause: string;
  jurisdiction: string;
  signatures: ContractSignature[];
  milestones?: Milestone[];
  confidentialityClause?: string;
  intellectualPropertyRights?: string;
  latePaymentPenalties?: string;
  communicationPolicy?: string;
  workingHours?: string;
  disputeResolutionMethod?: string;
  customClauses?: string[];
  attachments?: string[];
}

export interface ProposalContent {
  proposalTitle: string;
  clientInfo: string;
  problemStatement: string;
  proposedSolution: string;
  scopeOfWork: string;
  pricingSummary: string;
  timeline: string;
  deliverables: string;
  callToAction: string;
  pricingLineItems: LineItem[];
  caseStudies?: string;
  testimonials?: string;
  teamIntroduction?: string;
  assumptions?: string;
  risks?: string;
  comparisonOptions?: string;
  faq?: string;
  visuals?: string;
  appendix?: string;
}

export interface OnboardingContent {
  welcomeTitle: string;
  clientName: string;
  projectOverview: string;
  nextSteps: string;
  communicationChannels: string;
  timelineOverview: string;
  toolsUsed: string[];
  teamIntroduction?: string;
  projectMilestones?: string;
  fileSubmissionInstructions?: string;
  meetingSchedule?: string;
  expectations?: string;
  responseTimePolicy?: string;
  resourcesLinks?: string;
  faq?: string;
}

export type DocumentRecord =
  | (DocumentBase & { type: 'invoice'; content: InvoiceContent })
  | (DocumentBase & { type: 'estimate'; content: EstimateContent })
  | (DocumentBase & { type: 'proposal'; content: ProposalContent })
  | (DocumentBase & { type: 'agreement'; content: AgreementContent })
  | (DocumentBase & { type: 'onboarding'; content: OnboardingContent });

/** Internal — testimonial request (not a client PDF doc). */
export interface ReviewRequest {
  id: string;
  requestId: string;
  clientName: string;
  freelancerId: string;
  clientId?: string;
  projectId?: string;
  requestMessage: string;
  reviewLink: string;
  status: ReviewRequestStatus;
  ratingPrompt?: string;
  projectReference?: string;
  reminderSchedule?: string;
  personalizedMessage?: string;
  emailTemplateUsed?: string;
  createdAt: string;
}

/** Meta record for AI drafts (promote to Document or discard). */
export interface AiGeneration {
  id: string;
  documentType: DocumentType;
  generatedContent: string;
  inputPrompt: string;
  userId: string;
  createdAt: string;
  tone?: AiTone;
  industryContext?: string;
  confidenceScore?: number;
  revisionHistory?: string[];
  templateUsedId?: string;
}

export interface TemplateBlockSchema {
  version: 1;
  sections: { id: string; title: string; fieldKeys: string[] }[];
}

export interface DocumentTemplate {
  id: string;
  templateName: string;
  documentType: DocumentType;
  structure: TemplateBlockSchema;
  ownerId: string;
  visibility: TemplateVisibility;
  description?: string;
  tags?: string[];
  previewUrl?: string;
  usageCount?: number;
  rating?: number;
  aiOptimized?: boolean;
  category?: string;
}

export interface DashboardMetrics {
  totalInvoiced: number;
  pendingEstimates: number;
  activeClients: number;
  draftsCount: number;
}
