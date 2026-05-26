import { DocumentType } from '@repo/shared';

import type {
  AgreementContent,
  Business,
  Client,
  DocumentMetadata,
  DocumentRecord,
  EstimateContent,
  InvoiceContent,
  LineItem,
  OnboardingContent,
  PartyInfo,
  ProposalContent,
} from './types';
import { lineItemsTotal } from './utils';

const MOCK_OWNER_ID = 'user-alex';

export function partyFromBusiness(business: Business): PartyInfo {
  return {
    name: business.legalName ?? business.name,
    email: business.email,
    company: business.name,
    phone: business.phone,
    address: business.address,
  };
}

export function partyFromClient(client: Client): PartyInfo {
  return {
    name: client.name,
    email: client.email,
    company: client.company,
    phone: client.phone,
    address: client.address,
  };
}

export function defaultInvoiceContent(
  business: Business,
  client: Client,
): InvoiceContent {
  return {
    invoiceNumber: 'INV-NEW',
    issueDate: new Date().toISOString().slice(0, 10),
    dueDate: new Date().toISOString().slice(0, 10),
    sender: partyFromBusiness(business),
    recipient: partyFromClient(client),
    lineItems: [
      {
        id: 'li-1',
        description: 'Professional services',
        quantity: 1,
        unitPrice: 0,
      },
    ],
    totalAmount: 0,
    currency: business.defaultCurrency,
    paymentStatus: 'draft',
    paymentInstructions: business.paymentInstructions,
    lateFeePolicy: '1.5% per month on balances past due date.',
    logoUrl: business.logoUrl,
    notes: 'Thank you for your business.',
  };
}

export function defaultEstimateContent(
  business: Business,
  client: Client,
): EstimateContent {
  return {
    estimateNumber: 'EST-NEW',
    issueDate: new Date().toISOString().slice(0, 10),
    sender: partyFromBusiness(business),
    recipient: partyFromClient(client),
    lineItems: [
      {
        id: 'li-1',
        description: 'Quoted work',
        quantity: 1,
        unitPrice: 0,
      },
    ],
    estimatedTotal: 0,
    currency: business.defaultCurrency,
    validityPeriod: 'Valid 14 days from issue date.',
    assumptions: 'Client provides assets within 5 business days.',
    exclusions: 'Third-party licenses and ongoing maintenance.',
    approvalStatus: 'pending',
  };
}

export function defaultProposalContent(
  business: Business,
  client: Client,
): ProposalContent {
  return {
    proposalTitle: `Proposal for ${client.company}`,
    clientInfo: `${client.name} · ${client.email}\n${client.company}`,
    problemStatement: 'Describe the client problem you solve.',
    proposedSolution: 'Your approach and methodology.',
    scopeOfWork: 'Numbered deliverables and boundaries.',
    pricingSummary: 'Total investment summary',
    timeline: 'Phases and milestones',
    deliverables: 'What the client receives at handoff',
    callToAction: 'Reply to accept or schedule a call to sign.',
    pricingLineItems: [
      { id: 'li-1', description: 'Phase 1', quantity: 1, unitPrice: 0 },
    ],
    assumptions: 'Two revision rounds per phase unless noted.',
  };
}

export function defaultAgreementContent(
  business: Business,
  client: Client,
): AgreementContent {
  return {
    contractTitle: `Services agreement — ${client.company}`,
    parties: [
      {
        role: 'freelancer',
        name: business.legalName ?? business.name,
        email: business.email,
        company: business.name,
      },
      {
        role: 'client',
        name: client.name,
        email: client.email,
        company: client.company,
      },
    ],
    effectiveDate: new Date().toISOString().slice(0, 10),
    scopeOfWork: 'Services as described in the attached statement of work.',
    paymentTerms: 'Net 30 unless otherwise agreed in writing.',
    deliverables: 'Per statement of work and acceptance criteria.',
    revisionPolicy: 'Two revision rounds per deliverable unless scoped otherwise.',
    terminationClause: 'Either party may terminate with 14 days written notice.',
    jurisdiction: 'State of Hawaii, United States',
    signatures: [
      { partyRole: 'freelancer', signatureLabel: 'Freelancer' },
      { partyRole: 'client', signatureLabel: 'Client' },
    ],
    confidentialityClause: 'Mutual confidentiality for 3 years.',
    intellectualPropertyRights: 'Work product assigned to client upon full payment.',
  };
}

export function defaultOnboardingContent(
  _business: Business,
  client: Client,
): OnboardingContent {
  return {
    welcomeTitle: `Welcome, ${client.name}`,
    clientName: client.name,
    projectOverview: 'Brief overview of goals and success metrics.',
    nextSteps: '1. Sign agreement\n2. Submit assets\n3. Kickoff call',
    communicationChannels: 'Slack #project · Email for billing',
    timelineOverview: 'Week 1: Discovery · Week 2–4: Build · Week 5: Launch',
    toolsUsed: ['Slack', 'Notion', 'Figma'],
    expectations: 'Weekly async updates; decisions within 2 business days.',
    responseTimePolicy: 'Replies within one business day.',
  };
}

export function defaultContentForType(
  type: DocumentType,
  business: Business,
  client: Client,
): DocumentRecord['content'] {
  switch (type) {
    case DocumentType.INVOICE:
      return defaultInvoiceContent(business, client);
    case DocumentType.ESTIMATE:
      return defaultEstimateContent(business, client);
    case DocumentType.PROPOSAL:
      return defaultProposalContent(business, client);
    case DocumentType.AGREEMENT:
      return defaultAgreementContent(business, client);
    case DocumentType.ONBOARDING:
      return defaultOnboardingContent(business, client);
    default:
      return defaultInvoiceContent(business, client);
  }
}

export function buildMetadata(
  type: DocumentType,
  content: DocumentRecord['content'],
  business: Business,
): DocumentMetadata {
  const today = new Date().toISOString().slice(0, 10);
  switch (type) {
    case DocumentType.INVOICE: {
      const c = content as InvoiceContent;
      const total = lineItemsTotal(c.lineItems);
      return {
        documentNumber: c.invoiceNumber,
        currency: c.currency,
        issueDate: c.issueDate,
        dueDate: c.dueDate,
        totalAmount: total,
        logoUrl: c.logoUrl ?? business.logoUrl,
      };
    }
    case DocumentType.ESTIMATE: {
      const c = content as EstimateContent;
      return {
        documentNumber: c.estimateNumber,
        currency: c.currency,
        issueDate: c.issueDate,
        totalAmount: lineItemsTotal(c.lineItems),
        logoUrl: business.logoUrl,
      };
    }
    case DocumentType.PROPOSAL: {
      const c = content as ProposalContent;
      return {
        documentNumber: 'PROP-NEW',
        currency: business.defaultCurrency,
        issueDate: today,
        totalAmount: lineItemsTotal(c.pricingLineItems),
        logoUrl: business.logoUrl,
      };
    }
    case DocumentType.AGREEMENT:
      return {
        documentNumber: 'AGR-NEW',
        currency: business.defaultCurrency,
        issueDate: (content as AgreementContent).effectiveDate,
        totalAmount: 0,
        logoUrl: business.logoUrl,
      };
    case DocumentType.ONBOARDING:
      return {
        documentNumber: 'ONB-NEW',
        currency: business.defaultCurrency,
        issueDate: today,
        totalAmount: 0,
        logoUrl: business.logoUrl,
      };
    default:
      return {
        documentNumber: 'DOC-NEW',
        currency: business.defaultCurrency,
        issueDate: today,
        totalAmount: 0,
      };
  }
}

export function computeDocumentAmount(doc: DocumentRecord): number {
  switch (doc.type) {
    case 'invoice':
      return lineItemsTotal(doc.content.lineItems);
    case 'estimate':
      return lineItemsTotal(doc.content.lineItems);
    case 'proposal':
      return lineItemsTotal(doc.content.pricingLineItems);
    case 'agreement':
    case 'onboarding':
      return 0;
    default:
      return 0;
  }
}

export function syncMetadataTotals(doc: DocumentRecord): DocumentRecord {
  const total = computeDocumentAmount(doc);
  const metadata = { ...doc.metadata, totalAmount: total };
  if (doc.type === 'invoice') {
    return {
      ...doc,
      metadata,
      content: { ...doc.content, totalAmount: total },
    };
  }
  if (doc.type === 'estimate') {
    return {
      ...doc,
      metadata,
      content: { ...doc.content, estimatedTotal: total },
    };
  }
  return { ...doc, metadata };
}

export function getLineItemsFromDoc(doc: DocumentRecord): LineItem[] | null {
  switch (doc.type) {
    case 'invoice':
      return doc.content.lineItems;
    case 'estimate':
      return doc.content.lineItems;
    case 'proposal':
      return doc.content.pricingLineItems;
    default:
      return null;
  }
}

export function setLineItemsOnDoc(
  doc: DocumentRecord,
  items: LineItem[],
): DocumentRecord {
  let next: DocumentRecord;
  switch (doc.type) {
    case 'invoice':
      next = {
        ...doc,
        content: { ...doc.content, lineItems: items },
      };
      break;
    case 'estimate':
      next = {
        ...doc,
        content: { ...doc.content, lineItems: items },
      };
      break;
    case 'proposal':
      next = {
        ...doc,
        content: { ...doc.content, pricingLineItems: items },
      };
      break;
    default:
      return doc;
  }
  return syncMetadataTotals(next);
}

export function documentNumberPrefix(type: DocumentType): string {
  switch (type) {
    case DocumentType.INVOICE:
      return 'INV';
    case DocumentType.ESTIMATE:
      return 'EST';
    case DocumentType.PROPOSAL:
      return 'PROP';
    case DocumentType.AGREEMENT:
      return 'AGR';
    case DocumentType.ONBOARDING:
      return 'ONB';
    default:
      return 'DOC';
  }
}

export { MOCK_OWNER_ID };
