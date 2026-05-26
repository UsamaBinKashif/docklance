import { DocumentType } from '@repo/shared';

export type FieldKind =
  | 'text'
  | 'number'
  | 'date'
  | 'textarea'
  | 'select'
  | 'line-items'
  | 'string-list';

export interface FormFieldConfig {
  key: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
  options?: { value: string; label: string }[];
  section: string;
  required?: boolean;
}

export interface DocumentTypeMeta {
  label: string;
  plural: string;
  description: string;
  createLabel: string;
}

export const KANBAN_COLUMN_HEADER_CLASS =
  'border-b border-border/80 bg-card-cream/90';

export const DOCUMENT_TYPE_META: Record<DocumentType, DocumentTypeMeta> = {
  [DocumentType.INVOICE]: {
    label: 'Invoice',
    plural: 'Invoices',
    description:
      'Bill for completed work — line items, tax, payment status, and instructions.',
    createLabel: 'Create invoice',
  },
  [DocumentType.ESTIMATE]: {
    label: 'Estimate',
    plural: 'Estimates',
    description:
      'Non-binding quote with validity, assumptions, exclusions, and approval status.',
    createLabel: 'Create estimate',
  },
  [DocumentType.PROPOSAL]: {
    label: 'Proposal',
    plural: 'Proposals',
    description:
      'Win the project — problem, solution, scope, timeline, pricing, and CTA.',
    createLabel: 'Create proposal',
  },
  [DocumentType.AGREEMENT]: {
    label: 'Agreement',
    plural: 'Agreements',
    description:
      'Binding contract — scope, payment, deliverables, legal clauses, signatures.',
    createLabel: 'Create agreement',
  },
  [DocumentType.ONBOARDING]: {
    label: 'Onboarding doc',
    plural: 'Onboarding',
    description:
      'Welcome pack — overview, next steps, channels, tools, and expectations.',
    createLabel: 'Create onboarding doc',
  },
};

export function getFormFieldsForType(type: DocumentType): FormFieldConfig[] {
  switch (type) {
    case DocumentType.INVOICE:
      return [
        {
          key: 'lineItems',
          label: 'Line items',
          kind: 'line-items',
          section: 'Line items',
        },
        {
          key: 'taxRate',
          label: 'Tax rate (%)',
          kind: 'number',
          section: 'Totals',
        },
        {
          key: 'discount',
          label: 'Discount',
          kind: 'number',
          section: 'Totals',
        },
        {
          key: 'paymentStatus',
          label: 'Payment status',
          kind: 'select',
          section: 'Payment',
          options: [
            { value: 'draft', label: 'Draft' },
            { value: 'sent', label: 'Sent' },
            { value: 'paid', label: 'Paid' },
            { value: 'overdue', label: 'Overdue' },
          ],
        },
        {
          key: 'paymentInstructions',
          label: 'Payment instructions',
          kind: 'textarea',
          section: 'Payment',
        },
        {
          key: 'lateFeePolicy',
          label: 'Late fee policy',
          kind: 'textarea',
          section: 'Payment',
        },
        {
          key: 'projectReference',
          label: 'Project / SOW reference',
          kind: 'text',
          section: 'References',
        },
        {
          key: 'purchaseOrderNumber',
          label: 'Purchase order #',
          kind: 'text',
          section: 'References',
        },
        {
          key: 'notes',
          label: 'Notes',
          kind: 'textarea',
          section: 'Footer',
        },
        {
          key: 'footerMessage',
          label: 'Footer message',
          kind: 'textarea',
          section: 'Footer',
        },
      ];
    case DocumentType.ESTIMATE:
      return [
        {
          key: 'lineItems',
          label: 'Quoted line items',
          kind: 'line-items',
          section: 'Pricing',
        },
        {
          key: 'validityPeriod',
          label: 'Validity period',
          kind: 'textarea',
          section: 'Terms',
          required: true,
        },
        {
          key: 'approvalStatus',
          label: 'Approval status',
          kind: 'select',
          section: 'Terms',
          options: [
            { value: 'pending', label: 'Pending' },
            { value: 'accepted', label: 'Accepted' },
            { value: 'rejected', label: 'Rejected' },
          ],
        },
        {
          key: 'assumptions',
          label: 'Assumptions',
          kind: 'textarea',
          section: 'Terms',
        },
        {
          key: 'exclusions',
          label: 'Exclusions',
          kind: 'textarea',
          section: 'Terms',
        },
        {
          key: 'timelineEstimate',
          label: 'Timeline estimate',
          kind: 'textarea',
          section: 'Terms',
        },
        {
          key: 'discount',
          label: 'Discount',
          kind: 'number',
          section: 'Pricing',
        },
        {
          key: 'taxEstimate',
          label: 'Tax estimate',
          kind: 'number',
          section: 'Pricing',
        },
        {
          key: 'notes',
          label: 'Notes',
          kind: 'textarea',
          section: 'Terms',
        },
        {
          key: 'signatureBlock',
          label: 'Signature block',
          kind: 'textarea',
          section: 'Sign-off',
        },
      ];
    case DocumentType.PROPOSAL:
      return [
        {
          key: 'proposalTitle',
          label: 'Proposal title',
          kind: 'text',
          section: 'Header',
          required: true,
        },
        {
          key: 'clientInfo',
          label: 'Client info block',
          kind: 'textarea',
          section: 'Header',
        },
        {
          key: 'problemStatement',
          label: 'Problem statement',
          kind: 'textarea',
          section: 'Overview',
          required: true,
        },
        {
          key: 'proposedSolution',
          label: 'Proposed solution',
          kind: 'textarea',
          section: 'Overview',
          required: true,
        },
        {
          key: 'scopeOfWork',
          label: 'Scope of work',
          kind: 'textarea',
          section: 'Scope',
          required: true,
        },
        {
          key: 'deliverables',
          label: 'Deliverables',
          kind: 'textarea',
          section: 'Scope',
          required: true,
        },
        {
          key: 'timeline',
          label: 'Timeline',
          kind: 'textarea',
          section: 'Timeline',
          required: true,
        },
        {
          key: 'pricingLineItems',
          label: 'Pricing breakdown',
          kind: 'line-items',
          section: 'Investment',
        },
        {
          key: 'pricingSummary',
          label: 'Pricing summary',
          kind: 'text',
          section: 'Investment',
          required: true,
        },
        {
          key: 'callToAction',
          label: 'Call to action',
          kind: 'textarea',
          section: 'Close',
          required: true,
        },
        {
          key: 'assumptions',
          label: 'Assumptions',
          kind: 'textarea',
          section: 'Optional',
        },
        {
          key: 'risks',
          label: 'Risks',
          kind: 'textarea',
          section: 'Optional',
        },
        {
          key: 'caseStudies',
          label: 'Case studies',
          kind: 'textarea',
          section: 'Optional',
        },
        {
          key: 'testimonials',
          label: 'Testimonials',
          kind: 'textarea',
          section: 'Optional',
        },
        {
          key: 'faq',
          label: 'FAQ',
          kind: 'textarea',
          section: 'Optional',
        },
      ];
    case DocumentType.AGREEMENT:
      return [
        {
          key: 'contractTitle',
          label: 'Contract title',
          kind: 'text',
          section: 'Parties',
          required: true,
        },
        {
          key: 'scopeOfWork',
          label: 'Scope of work',
          kind: 'textarea',
          section: 'Services',
          required: true,
        },
        {
          key: 'paymentTerms',
          label: 'Payment terms',
          kind: 'textarea',
          section: 'Commercial',
          required: true,
        },
        {
          key: 'deliverables',
          label: 'Deliverables',
          kind: 'textarea',
          section: 'Services',
          required: true,
        },
        {
          key: 'revisionPolicy',
          label: 'Revision policy',
          kind: 'textarea',
          section: 'Services',
          required: true,
        },
        {
          key: 'terminationClause',
          label: 'Termination clause',
          kind: 'textarea',
          section: 'Legal',
          required: true,
        },
        {
          key: 'jurisdiction',
          label: 'Jurisdiction',
          kind: 'text',
          section: 'Legal',
          required: true,
        },
        {
          key: 'confidentialityClause',
          label: 'Confidentiality (NDA)',
          kind: 'textarea',
          section: 'Legal',
        },
        {
          key: 'intellectualPropertyRights',
          label: 'Intellectual property',
          kind: 'textarea',
          section: 'Legal',
        },
        {
          key: 'latePaymentPenalties',
          label: 'Late payment penalties',
          kind: 'textarea',
          section: 'Commercial',
        },
        {
          key: 'disputeResolutionMethod',
          label: 'Dispute resolution',
          kind: 'textarea',
          section: 'Legal',
        },
      ];
    case DocumentType.ONBOARDING:
      return [
        {
          key: 'welcomeTitle',
          label: 'Welcome title',
          kind: 'text',
          section: 'Welcome',
          required: true,
        },
        {
          key: 'clientName',
          label: 'Client name',
          kind: 'text',
          section: 'Welcome',
          required: true,
        },
        {
          key: 'projectOverview',
          label: 'Project overview',
          kind: 'textarea',
          section: 'Overview',
          required: true,
        },
        {
          key: 'nextSteps',
          label: 'Next steps',
          kind: 'textarea',
          section: 'Overview',
          required: true,
        },
        {
          key: 'communicationChannels',
          label: 'Communication channels',
          kind: 'textarea',
          section: 'Communication',
          required: true,
        },
        {
          key: 'timelineOverview',
          label: 'Timeline overview',
          kind: 'textarea',
          section: 'Timeline',
          required: true,
        },
        {
          key: 'toolsUsed',
          label: 'Tools used (comma-separated)',
          kind: 'string-list',
          section: 'Tools',
          required: true,
        },
        {
          key: 'expectations',
          label: 'Expectations',
          kind: 'textarea',
          section: 'Policies',
        },
        {
          key: 'responseTimePolicy',
          label: 'Response time policy',
          kind: 'textarea',
          section: 'Policies',
        },
        {
          key: 'resourcesLinks',
          label: 'Resource links',
          kind: 'textarea',
          section: 'Resources',
        },
        {
          key: 'faq',
          label: 'FAQ',
          kind: 'textarea',
          section: 'Resources',
        },
      ];
    default:
      return [];
  }
}

export const DOC_CREATE_OPTIONS = [
  DocumentType.INVOICE,
  DocumentType.ESTIMATE,
  DocumentType.PROPOSAL,
  DocumentType.AGREEMENT,
  DocumentType.ONBOARDING,
] as const;
