import { DocumentType } from '@repo/shared';

import type {
  AgreementFields,
  DocumentRecord,
  EstimateFields,
  InvoiceFields,
  LineItem,
  OnboardingFields,
  ProposalFields,
} from './types';
import { lineItemsTotal } from './utils';

export function defaultInvoiceFields(): InvoiceFields {
  return {
    contractReference: 'SOW-2026-014',
    lineItems: [
      {
        id: 'li-1',
        description: 'Sprint 4 — dashboard implementation',
        quantity: 1,
        unitPrice: 4800,
      },
    ],
    taxRatePercent: 0,
    paymentTerms: 'Net 30',
    paymentInstructions:
      'ACH: Rivera Studio · Routing 062000 · Account 12345678\nInclude invoice number in reference.',
    lateFeePolicy: '1.5% per month on balances past due date.',
    taxIdentifier: 'EIN 12-3456789',
    footerNotes: 'Thank you for your business.',
  };
}

export function defaultEstimateFields(): EstimateFields {
  return {
    projectReference: 'Mobile app phase 2',
    lineItems: [
      {
        id: 'li-1',
        description: 'iOS + Android UI build',
        quantity: 1,
        unitPrice: 9800,
      },
      {
        id: 'li-2',
        description: 'API integration & QA',
        quantity: 1,
        unitPrice: 4400,
      },
    ],
    validityNote: 'This estimate is valid for 30 days from issue date.',
    assumptions:
      'Client provides brand assets within 5 business days. Weekly feedback cycles.',
    exclusions: 'App store fees, third-party SDK licenses, ongoing maintenance.',
    depositTerms: '50% deposit to schedule kickoff; remainder on delivery.',
  };
}

export function defaultProposalFields(): ProposalFields {
  return {
    problemStatement:
      'Marketing site conversion is flat; current CMS is hard for the team to update.',
    approach:
      'Discovery workshop, design system extension, Next.js marketing site, CMS handoff.',
    deliverables:
      '1. UX audit report\n2. Figma design files\n3. Production site + editor training',
    timelinePhases:
      'Week 1–2: Discovery & design\nWeek 3–5: Build\nWeek 6: Launch & handoff',
    pricingLineItems: [
      { id: 'li-1', description: 'Design phase', quantity: 1, unitPrice: 4500 },
      { id: 'li-2', description: 'Development phase', quantity: 1, unitPrice: 8000 },
    ],
    investmentSummary: 'Total investment: $12,500 (fixed fee)',
    whyYou:
      '8+ years shipping product sites for B2B SaaS; recent launches for Clorio and Northwind.',
    nextSteps: 'Sign agreement, pay 50% deposit, schedule kickoff call.',
    termsRevisions: 'Two revision rounds per phase. IP transfers on final payment.',
  };
}

export function defaultAgreementFields(): AgreementFields {
  return {
    servicesDescription:
      'Independent contractor will perform product design and front-end development per attached SOW.',
    compensationType: 'fixed',
    rateOrFee: '$12,500 USD fixed fee',
    paymentSchedule: '50% on signature, 50% on final acceptance.',
    ipOwnership:
      'Work product assigned to Client upon full payment (work-for-hire).',
    confidentiality:
      'Both parties keep confidential information secret for 3 years.',
    terminationNotice: 'Either party may terminate with 14 days written notice.',
    governingLaw: 'State of Hawaii, United States',
    liabilityLimit:
      'Liability capped at fees paid in the 12 months preceding the claim.',
  };
}

export function defaultOnboardingFields(): OnboardingFields {
  return {
    kickoffDate: '2026-06-02',
    billingContact: 'pay@kappybara.ai — AP team',
    invoicingProcess: 'Email PDF to AP; Net 30; PO # required on invoice.',
    poRequired: 'Yes — PO-88421',
    checklist:
      '☐ W-9 / tax form collected\n☐ MSA signed\n☐ SOW attached\n☐ Payment method confirmed\n☐ NDA executed',
    sowDeliverables: 'Design system, marketing site, editor documentation',
    acceptanceCriteria:
      'Stakeholder sign-off on staging URL; Lighthouse performance ≥ 90.',
    accessRequirements: 'Figma, GitHub org, Slack channel, brand asset folder',
    internalNotes: 'Primary stakeholder: Kappy (CEO). Weekly sync Tuesdays.',
  };
}

export function defaultFieldsForType(
  type: DocumentType,
): DocumentRecord['fields'] {
  switch (type) {
    case DocumentType.INVOICE:
      return defaultInvoiceFields();
    case DocumentType.ESTIMATE:
      return defaultEstimateFields();
    case DocumentType.PROPOSAL:
      return defaultProposalFields();
    case DocumentType.AGREEMENT:
      return defaultAgreementFields();
    case DocumentType.ONBOARDING:
      return defaultOnboardingFields();
    default:
      return defaultInvoiceFields();
  }
}

export function computeDocumentAmount(doc: DocumentRecord): number {
  switch (doc.type) {
    case DocumentType.INVOICE:
      return lineItemsTotal(doc.fields.lineItems);
    case DocumentType.ESTIMATE:
      return lineItemsTotal(doc.fields.lineItems);
    case DocumentType.PROPOSAL:
      return lineItemsTotal(doc.fields.pricingLineItems);
    case DocumentType.AGREEMENT:
    case DocumentType.ONBOARDING:
      return 0;
    default:
      return 0;
  }
}

export function getLineItemsFromDoc(doc: DocumentRecord): LineItem[] | null {
  switch (doc.type) {
    case DocumentType.INVOICE:
      return doc.fields.lineItems;
    case DocumentType.ESTIMATE:
      return doc.fields.lineItems;
    case DocumentType.PROPOSAL:
      return doc.fields.pricingLineItems;
    default:
      return null;
  }
}

export function setLineItemsOnDoc(
  doc: DocumentRecord,
  items: LineItem[],
): DocumentRecord {
  const amount = lineItemsTotal(items);
  switch (doc.type) {
    case DocumentType.INVOICE:
      return {
        ...doc,
        amount,
        fields: { ...doc.fields, lineItems: items },
      };
    case DocumentType.ESTIMATE:
      return {
        ...doc,
        amount,
        fields: { ...doc.fields, lineItems: items },
      };
    case DocumentType.PROPOSAL:
      return {
        ...doc,
        amount,
        fields: { ...doc.fields, pricingLineItems: items },
      };
    default:
      return doc;
  }
}
