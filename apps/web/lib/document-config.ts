import { DocumentType } from '@repo/shared';

export type FieldKind =
  | 'text'
  | 'number'
  | 'date'
  | 'textarea'
  | 'select'
  | 'line-items';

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
  columnClass: string;
}

export const DOCUMENT_TYPE_META: Record<DocumentType, DocumentTypeMeta> = {
  [DocumentType.INVOICE]: {
    label: 'Invoice',
    plural: 'Invoices',
    description:
      'Bill for completed work — line items, due date, tax ID, and payment instructions.',
    createLabel: 'Create invoice',
    columnClass: 'bg-primary/15 border-primary/25',
  },
  [DocumentType.ESTIMATE]: {
    label: 'Estimate',
    plural: 'Estimates',
    description:
      'Non-binding quote with validity period, assumptions, and deposit terms.',
    createLabel: 'Create estimate',
    columnClass: 'bg-amber-500/10 border-amber-500/25',
  },
  [DocumentType.PROPOSAL]: {
    label: 'Proposal',
    plural: 'Proposals',
    description:
      'Win the project — problem, approach, deliverables, timeline, and investment.',
    createLabel: 'Create proposal',
    columnClass: 'bg-violet-500/10 border-violet-500/25',
  },
  [DocumentType.AGREEMENT]: {
    label: 'Agreement',
    plural: 'Agreements',
    description:
      'Binding contract — services, compensation, IP, confidentiality, termination.',
    createLabel: 'Create agreement',
    columnClass: 'bg-emerald-500/10 border-emerald-500/25',
  },
  [DocumentType.ONBOARDING]: {
    label: 'Onboarding doc',
    plural: 'Onboarding',
    description:
      'Kickoff checklist — tax forms, SOW, billing contact, PO, and access.',
    createLabel: 'Create onboarding doc',
    columnClass: 'bg-rose-500/10 border-rose-500/25',
  },
};

/** Distinct field sets per document type (no shared mega-schema) */
export function getFormFieldsForType(type: DocumentType): FormFieldConfig[] {
  switch (type) {
    case DocumentType.INVOICE:
      return [
        {
          key: 'contractReference',
          label: 'Contract / SOW reference',
          kind: 'text',
          section: 'References',
          placeholder: 'SOW-2026-014',
          required: true,
        },
        {
          key: 'lineItems',
          label: 'Billable line items',
          kind: 'line-items',
          section: 'Line items',
        },
        {
          key: 'taxRatePercent',
          label: 'Tax rate (%)',
          kind: 'number',
          section: 'Totals',
        },
        {
          key: 'paymentTerms',
          label: 'Payment terms',
          kind: 'select',
          section: 'Payment',
          options: [
            { value: 'Due on receipt', label: 'Due on receipt' },
            { value: 'Net 15', label: 'Net 15' },
            { value: 'Net 30', label: 'Net 30' },
          ],
        },
        {
          key: 'paymentInstructions',
          label: 'Payment instructions',
          kind: 'textarea',
          section: 'Payment',
          placeholder: 'ACH, PayPal, or check payable to…',
        },
        {
          key: 'lateFeePolicy',
          label: 'Late fee policy',
          kind: 'textarea',
          section: 'Payment',
        },
        {
          key: 'taxIdentifier',
          label: 'Tax ID (EIN / SSN note)',
          kind: 'text',
          section: 'Tax',
          placeholder: 'EIN 12-3456789',
        },
        {
          key: 'footerNotes',
          label: 'Footer notes',
          kind: 'textarea',
          section: 'Footer',
        },
      ];
    case DocumentType.ESTIMATE:
      return [
        {
          key: 'projectReference',
          label: 'Project reference',
          kind: 'text',
          section: 'Quote details',
          required: true,
        },
        {
          key: 'lineItems',
          label: 'Quoted line items',
          kind: 'line-items',
          section: 'Pricing',
        },
        {
          key: 'validityNote',
          label: 'Validity period',
          kind: 'textarea',
          section: 'Terms',
          placeholder: 'Valid 30 days from issue date…',
        },
        {
          key: 'assumptions',
          label: 'Assumptions',
          kind: 'textarea',
          section: 'Terms',
        },
        {
          key: 'exclusions',
          label: 'Exclusions (out of scope)',
          kind: 'textarea',
          section: 'Terms',
        },
        {
          key: 'depositTerms',
          label: 'Deposit / schedule',
          kind: 'textarea',
          section: 'Terms',
          placeholder: '50% deposit to begin work…',
        },
      ];
    case DocumentType.PROPOSAL:
      return [
        {
          key: 'problemStatement',
          label: 'Problem statement',
          kind: 'textarea',
          section: 'Overview',
          required: true,
        },
        {
          key: 'approach',
          label: 'Your approach',
          kind: 'textarea',
          section: 'Overview',
        },
        {
          key: 'deliverables',
          label: 'Deliverables (numbered)',
          kind: 'textarea',
          section: 'Scope',
          required: true,
        },
        {
          key: 'timelinePhases',
          label: 'Timeline & phases',
          kind: 'textarea',
          section: 'Timeline',
        },
        {
          key: 'pricingLineItems',
          label: 'Pricing breakdown',
          kind: 'line-items',
          section: 'Investment',
        },
        {
          key: 'investmentSummary',
          label: 'Investment summary',
          kind: 'text',
          section: 'Investment',
          placeholder: 'Total: $12,500 fixed',
        },
        {
          key: 'whyYou',
          label: 'Why you',
          kind: 'textarea',
          section: 'Qualifications',
        },
        {
          key: 'nextSteps',
          label: 'Next steps (CTA)',
          kind: 'textarea',
          section: 'Close',
        },
        {
          key: 'termsRevisions',
          label: 'Terms & revisions',
          kind: 'textarea',
          section: 'Terms',
        },
      ];
    case DocumentType.AGREEMENT:
      return [
        {
          key: 'servicesDescription',
          label: 'Services description',
          kind: 'textarea',
          section: 'Services',
          required: true,
        },
        {
          key: 'compensationType',
          label: 'Compensation type',
          kind: 'select',
          section: 'Compensation',
          options: [
            { value: 'hourly', label: 'Hourly rate' },
            { value: 'fixed', label: 'Fixed fee' },
            { value: 'retainer', label: 'Monthly retainer' },
          ],
        },
        {
          key: 'rateOrFee',
          label: 'Rate / fee amount',
          kind: 'text',
          section: 'Compensation',
        },
        {
          key: 'paymentSchedule',
          label: 'Payment schedule',
          kind: 'textarea',
          section: 'Compensation',
        },
        {
          key: 'ipOwnership',
          label: 'IP / work product',
          kind: 'textarea',
          section: 'Legal',
        },
        {
          key: 'confidentiality',
          label: 'Confidentiality',
          kind: 'textarea',
          section: 'Legal',
        },
        {
          key: 'terminationNotice',
          label: 'Termination',
          kind: 'textarea',
          section: 'Legal',
        },
        {
          key: 'governingLaw',
          label: 'Governing law',
          kind: 'text',
          section: 'Legal',
        },
        {
          key: 'liabilityLimit',
          label: 'Liability cap',
          kind: 'textarea',
          section: 'Legal',
        },
      ];
    case DocumentType.ONBOARDING:
      return [
        {
          key: 'kickoffDate',
          label: 'Kickoff date',
          kind: 'date',
          section: 'Kickoff',
        },
        {
          key: 'billingContact',
          label: 'Billing contact',
          kind: 'text',
          section: 'Billing',
          required: true,
        },
        {
          key: 'invoicingProcess',
          label: 'Invoicing process',
          kind: 'textarea',
          section: 'Billing',
        },
        {
          key: 'poRequired',
          label: 'PO required?',
          kind: 'text',
          section: 'Billing',
          placeholder: 'Yes — PO-88421',
        },
        {
          key: 'checklist',
          label: 'Compliance checklist',
          kind: 'textarea',
          section: 'Checklist',
          required: true,
        },
        {
          key: 'sowDeliverables',
          label: 'SOW deliverables',
          kind: 'textarea',
          section: 'Deliverables',
        },
        {
          key: 'acceptanceCriteria',
          label: 'Acceptance criteria',
          kind: 'textarea',
          section: 'Deliverables',
        },
        {
          key: 'accessRequirements',
          label: 'Access & assets',
          kind: 'textarea',
          section: 'Access',
        },
        {
          key: 'internalNotes',
          label: 'Internal notes',
          kind: 'textarea',
          section: 'Notes',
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
