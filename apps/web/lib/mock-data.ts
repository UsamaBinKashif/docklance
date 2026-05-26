import { DocumentType } from '@repo/shared';

import {
  buildMetadata,
  computeDocumentAmount,
  defaultAgreementContent,
  defaultContentForType,
  defaultEstimateContent,
  defaultInvoiceContent,
  defaultOnboardingContent,
  defaultProposalContent,
  documentNumberPrefix,
  MOCK_OWNER_ID,
  syncMetadataTotals,
} from './document-content';
import type {
  AiGeneration,
  Business,
  Client,
  DashboardMetrics,
  DocumentRecord,
  DocumentTemplate,
  Project,
  ReviewRequest,
} from './types';

export const MOCK_USER = {
  id: MOCK_OWNER_ID,
  name: 'Alex Rivera',
  email: 'alex@riverastudio.dev',
};

export const MOCK_METRICS: DashboardMetrics = {
  totalInvoiced: 42850,
  pendingEstimates: 3,
  activeClients: 12,
  draftsCount: 5,
};

export const MOCK_BUSINESSES: Business[] = [
  {
    id: 'biz-fluid',
    ownerId: MOCK_OWNER_ID,
    name: 'Fluid',
    legalName: 'Fluid Creative LLC',
    logoUrl: '/logos/fluid.svg',
    email: 'hello@fluid.studio',
    phone: '+1 808 555 0100',
    address: 'Honolulu, HI',
    website: 'https://fluid.studio',
    taxId: 'EIN 98-7654321',
    defaultCurrency: 'USD',
    paymentInstructions:
      'ACH: Fluid Creative LLC · Include invoice # in memo.\nPayPal: pay@fluid.studio',
    isDefault: false,
  },
  {
    id: 'biz-zysotec',
    ownerId: MOCK_OWNER_ID,
    name: 'Zysotec',
    legalName: 'Zysotec Systems Inc.',
    logoUrl: '/logos/zysotec.svg',
    email: 'billing@zysotec.com',
    phone: '+1 415 555 0200',
    address: 'San Francisco, CA',
    website: 'https://zysotec.com',
    taxId: 'EIN 12-9988776',
    defaultCurrency: 'USD',
    paymentInstructions:
      'Wire to Zysotec Systems Inc. · SWIFT ZYSOUS33 · Reference invoice #.',
    isDefault: false,
  },
  {
    id: 'biz-rivera',
    ownerId: MOCK_OWNER_ID,
    name: 'Rivera Studio',
    legalName: 'Alex Rivera — Sole prop',
    email: 'alex@riverastudio.dev',
    defaultCurrency: 'USD',
    paymentInstructions:
      'ACH: Rivera Studio · Routing 062000 · Account 12345678',
    isDefault: true,
  },
];

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'client-1',
    name: 'Kappy Bara',
    email: 'pay@kappybara.ai',
    company: 'Kappybara AI',
    phone: '+1 808 555 0142',
    status: 'active',
    avatarInitials: 'KB',
    totalInvoiced: 18500,
    activeDocs: 6,
  },
  {
    id: 'client-2',
    name: 'Morgan Lee',
    email: 'morgan@northwind.io',
    company: 'Northwind Labs',
    status: 'active',
    avatarInitials: 'ML',
    totalInvoiced: 9200,
    activeDocs: 4,
  },
  {
    id: 'client-3',
    name: 'Sofia Chen',
    email: 'sofia@clorio.design',
    company: 'Clorio',
    status: 'lead',
    avatarInitials: 'SC',
    totalInvoiced: 0,
    activeDocs: 2,
  },
  {
    id: 'client-4',
    name: 'James Okonkwo',
    email: 'james@steadcrm.com',
    company: 'Stead CRM',
    status: 'active',
    avatarInitials: 'JO',
    totalInvoiced: 15150,
    activeDocs: 5,
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-kb-fluid',
    businessId: 'biz-fluid',
    clientId: 'client-1',
    name: 'Kappybara brand site',
    description: 'Marketing site redesign + CMS handoff',
    status: 'active',
    createdAt: '2026-01-10',
    updatedAt: '2026-05-18',
  },
  {
    id: 'proj-kb-zysotec',
    businessId: 'biz-zysotec',
    clientId: 'client-1',
    name: 'Mobile app phase 2',
    description: 'iOS/Android build under Zysotec entity',
    status: 'active',
    createdAt: '2026-03-01',
    updatedAt: '2026-05-12',
  },
  {
    id: 'proj-nw',
    businessId: 'biz-rivera',
    clientId: 'client-2',
    name: 'Northwind API program',
    status: 'active',
    createdAt: '2026-02-01',
    updatedAt: '2026-05-01',
  },
  {
    id: 'proj-clorio',
    businessId: 'biz-fluid',
    clientId: 'client-3',
    name: 'Design system audit',
    status: 'active',
    createdAt: '2026-04-15',
    updatedAt: '2026-05-06',
  },
  {
    id: 'proj-stead',
    businessId: 'biz-rivera',
    clientId: 'client-4',
    name: 'Stead CRM dashboard',
    status: 'completed',
    createdAt: '2025-11-01',
    updatedAt: '2026-02-28',
  },
];

function makeDoc(
  partial: Omit<DocumentRecord, 'metadata' | 'content' | 'senderId'> & {
    content: DocumentRecord['content'];
    metadata?: Partial<DocumentRecord['metadata']>;
  },
): DocumentRecord {
  const business =
    getBusinessById(partial.businessId) ?? MOCK_BUSINESSES[2]!;
  const baseMeta = buildMetadata(partial.type, partial.content, business);
  const metadata = { ...baseMeta, ...partial.metadata };
  const doc = {
    ...partial,
    senderId: MOCK_OWNER_ID,
    metadata,
    content: partial.content,
  } as DocumentRecord;
  return syncMetadataTotals(doc);
}

const fluid = MOCK_BUSINESSES[0]!;
const zysotec = MOCK_BUSINESSES[1]!;
const rivera = MOCK_BUSINESSES[2]!;
const kb = MOCK_CLIENTS[0]!;
const nw = MOCK_CLIENTS[1]!;
const clorio = MOCK_CLIENTS[2]!;
const stead = MOCK_CLIENTS[3]!;

export const MOCK_DOCUMENTS: DocumentRecord[] = [
  makeDoc({
    id: 'doc-1',
    type: DocumentType.INVOICE,
    title: 'January retainer',
    recipientId: 'client-1',
    businessId: fluid.id,
    projectId: 'proj-kb-fluid',
    status: 'paid',
    createdAt: '2026-01-15',
    updatedAt: '2026-01-20',
    content: {
      ...defaultInvoiceContent(fluid, kb),
      invoiceNumber: 'INV-000124',
      issueDate: '2026-01-15',
      dueDate: '2026-02-14',
      paymentStatus: 'paid',
      lineItems: [
        {
          id: 'li-1',
          description: 'January retainer — design & dev',
          quantity: 1,
          unitPrice: 6300,
        },
      ],
      projectReference: 'SOW-KB-2025-08',
    },
  }),
  makeDoc({
    id: 'doc-2',
    type: DocumentType.INVOICE,
    title: 'Sprint 4 delivery',
    recipientId: 'client-1',
    businessId: fluid.id,
    projectId: 'proj-kb-fluid',
    status: 'open',
    createdAt: '2026-05-01',
    updatedAt: '2026-05-02',
    content: {
      ...defaultInvoiceContent(fluid, kb),
      invoiceNumber: 'INV-000131',
      issueDate: '2026-05-01',
      dueDate: '2026-05-31',
      paymentStatus: 'sent',
      lineItems: [
        {
          id: 'li-1',
          description: 'Sprint 4 — dashboard implementation',
          quantity: 1,
          unitPrice: 4800,
        },
      ],
    },
  }),
  makeDoc({
    id: 'doc-3',
    type: DocumentType.ESTIMATE,
    title: 'Mobile app phase 2',
    recipientId: 'client-1',
    businessId: zysotec.id,
    projectId: 'proj-kb-zysotec',
    status: 'sent',
    createdAt: '2026-04-20',
    updatedAt: '2026-04-22',
    content: {
      ...defaultEstimateContent(zysotec, kb),
      estimateNumber: 'EST-000088',
      issueDate: '2026-04-20',
      validityPeriod: 'Valid 30 days from issue date.',
      lineItems: [
        { id: 'li-1', description: 'iOS + Android UI build', quantity: 1, unitPrice: 9800 },
        { id: 'li-2', description: 'API integration & QA', quantity: 1, unitPrice: 4400 },
      ],
    },
  }),
  makeDoc({
    id: 'doc-4',
    type: DocumentType.PROPOSAL,
    title: 'Brand site redesign',
    recipientId: 'client-1',
    businessId: fluid.id,
    projectId: 'proj-kb-fluid',
    status: 'draft',
    createdAt: '2026-05-10',
    updatedAt: '2026-05-18',
    metadata: { documentNumber: 'PROP-000041' },
    content: {
      ...defaultProposalContent(fluid, kb),
      proposalTitle: 'Brand site redesign',
      problemStatement:
        'Marketing site conversion is flat; CMS is hard for the team to update.',
      proposedSolution:
        'Discovery, design system extension, Next.js site, editor training.',
      pricingSummary: 'Total investment: $12,500 (fixed fee)',
      pricingLineItems: [
        { id: 'li-1', description: 'Design phase', quantity: 1, unitPrice: 4500 },
        { id: 'li-2', description: 'Development phase', quantity: 1, unitPrice: 8000 },
      ],
    },
  }),
  makeDoc({
    id: 'doc-5',
    type: DocumentType.AGREEMENT,
    title: 'Master services agreement',
    recipientId: 'client-1',
    businessId: fluid.id,
    projectId: 'proj-kb-fluid',
    status: 'signed',
    createdAt: '2025-11-01',
    updatedAt: '2025-11-05',
    metadata: { documentNumber: 'AGR-000012' },
    content: defaultAgreementContent(fluid, kb),
  }),
  makeDoc({
    id: 'doc-6',
    type: DocumentType.ONBOARDING,
    title: 'Kickoff checklist',
    recipientId: 'client-1',
    businessId: fluid.id,
    projectId: 'proj-kb-fluid',
    status: 'accepted',
    createdAt: '2025-11-06',
    updatedAt: '2025-11-08',
    metadata: { documentNumber: 'ONB-000003' },
    content: {
      ...defaultOnboardingContent(fluid, kb),
      welcomeTitle: 'Welcome to the Kappybara project',
    },
  }),
  makeDoc({
    id: 'doc-7',
    type: DocumentType.INVOICE,
    title: 'API integration',
    recipientId: 'client-2',
    businessId: rivera.id,
    projectId: 'proj-nw',
    status: 'past_due',
    createdAt: '2026-03-01',
    updatedAt: '2026-04-05',
    content: {
      ...defaultInvoiceContent(rivera, nw),
      invoiceNumber: 'INV-000118',
      paymentStatus: 'overdue',
      lineItems: [
        {
          id: 'li-1',
          description: 'API integration milestone',
          quantity: 1,
          unitPrice: 3600,
        },
      ],
      projectReference: 'NW-API-2026',
    },
  }),
  makeDoc({
    id: 'doc-8',
    type: DocumentType.ESTIMATE,
    title: 'Data pipeline',
    recipientId: 'client-2',
    businessId: rivera.id,
    projectId: 'proj-nw',
    status: 'draft',
    createdAt: '2026-05-12',
    updatedAt: '2026-05-12',
    content: {
      ...defaultEstimateContent(rivera, nw),
      estimateNumber: 'EST-000076',
      lineItems: [
        {
          id: 'li-1',
          description: 'Pipeline design & implementation',
          quantity: 1,
          unitPrice: 8900,
        },
      ],
    },
  }),
  makeDoc({
    id: 'doc-9',
    type: DocumentType.PROPOSAL,
    title: 'Design system audit',
    recipientId: 'client-3',
    businessId: fluid.id,
    projectId: 'proj-clorio',
    status: 'sent',
    createdAt: '2026-05-05',
    updatedAt: '2026-05-06',
    metadata: { documentNumber: 'PROP-000039' },
    content: {
      ...defaultProposalContent(fluid, clorio),
      problemStatement: 'Inconsistent components slowing delivery.',
      pricingSummary: 'Total: $4,500',
      pricingLineItems: [
        {
          id: 'li-1',
          description: 'Audit + recommendations',
          quantity: 1,
          unitPrice: 4500,
        },
      ],
    },
  }),
  makeDoc({
    id: 'doc-10',
    type: DocumentType.INVOICE,
    title: 'CRM dashboard',
    recipientId: 'client-4',
    businessId: rivera.id,
    projectId: 'proj-stead',
    status: 'paid',
    createdAt: '2026-02-10',
    updatedAt: '2026-02-28',
    content: {
      ...defaultInvoiceContent(rivera, stead),
      invoiceNumber: 'INV-000127',
      paymentStatus: 'paid',
      lineItems: [
        {
          id: 'li-1',
          description: 'CRM dashboard v1',
          quantity: 1,
          unitPrice: 7200,
        },
      ],
      projectReference: 'STEAD-CRM-V1',
    },
  }),
];

export const MOCK_REVIEW_REQUESTS: ReviewRequest[] = [
  {
    id: 'rev-1',
    requestId: 'RR-000014',
    clientName: kb.name,
    freelancerId: MOCK_OWNER_ID,
    clientId: kb.id,
    projectId: 'proj-kb-fluid',
    requestMessage: 'Would you share a short testimonial about our brand site project?',
    reviewLink: 'https://docklance.app/r/mock-token-kb',
    status: 'sent',
    ratingPrompt: '1–5 stars',
    projectReference: 'Kappybara brand site',
    createdAt: '2026-05-01',
  },
];

export const MOCK_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'tpl-1',
    templateName: 'Fixed-fee web proposal',
    documentType: DocumentType.PROPOSAL,
    structure: {
      version: 1,
      sections: [
        { id: 's1', title: 'Overview', fieldKeys: ['problemStatement', 'proposedSolution'] },
        { id: 's2', title: 'Scope', fieldKeys: ['scopeOfWork', 'deliverables'] },
        { id: 's3', title: 'Investment', fieldKeys: ['pricingLineItems', 'pricingSummary'] },
      ],
    },
    ownerId: MOCK_OWNER_ID,
    visibility: 'private',
    category: 'design',
    usageCount: 12,
    aiOptimized: true,
  },
];

export const MOCK_AI_GENERATIONS: AiGeneration[] = [
  {
    id: 'ai-1',
    documentType: DocumentType.PROPOSAL,
    generatedContent: 'Draft proposal body for Kappybara brand site…',
    inputPrompt: 'Write a friendly proposal for a marketing site redesign, $12.5k fixed.',
    userId: MOCK_OWNER_ID,
    createdAt: '2026-05-17T14:22:00Z',
    tone: 'friendly',
    confidenceScore: 0.91,
    templateUsedId: 'tpl-1',
  },
];

export function getDefaultBusiness(): Business {
  return MOCK_BUSINESSES.find((b) => b.isDefault) ?? MOCK_BUSINESSES[0]!;
}

export function getBusinessById(id: string): Business | undefined {
  return MOCK_BUSINESSES.find((b) => b.id === id);
}

export function getProjectById(id: string): Project | undefined {
  return MOCK_PROJECTS.find((p) => p.id === id);
}

export function getProjectsForClient(clientId: string): Project[] {
  return MOCK_PROJECTS.filter((p) => p.clientId === clientId);
}

export function getProjectsForBusiness(businessId: string): Project[] {
  return MOCK_PROJECTS.filter((p) => p.businessId === businessId);
}

export function getDocumentsForProject(projectId: string): DocumentRecord[] {
  return MOCK_DOCUMENTS.filter((d) => d.projectId === projectId);
}

export function getClientById(id: string): Client | undefined {
  return MOCK_CLIENTS.find((c) => c.id === id);
}

export function getDocumentById(id: string): DocumentRecord | undefined {
  return MOCK_DOCUMENTS.find((d) => d.id === id);
}

export function getDocumentsForClient(clientId: string): DocumentRecord[] {
  return MOCK_DOCUMENTS.filter((d) => d.recipientId === clientId);
}

export function createBlankDocument(
  type: DocumentType,
  options?: {
    clientId?: string;
    businessId?: string;
    projectId?: string;
  },
): DocumentRecord {
  const business = getBusinessById(options?.businessId ?? '') ?? getDefaultBusiness();
  const clientId = options?.clientId ?? 'client-1';
  const client = getClientById(clientId) ?? MOCK_CLIENTS[0]!;
  const projectId =
    options?.projectId ??
    MOCK_PROJECTS.find(
      (p) => p.clientId === clientId && p.businessId === business.id,
    )?.id;

  const content = defaultContentForType(type, business, client);
  const prefix = documentNumberPrefix(type);
  const today = new Date().toISOString().slice(0, 10);
  const id = `doc-new-${Date.now()}`;

  return makeDoc({
    id,
    type,
    title: `New ${type}`,
    recipientId: clientId,
    businessId: business.id,
    projectId,
    status: 'draft',
    createdAt: today,
    updatedAt: today,
    content,
    metadata: {
      ...buildMetadata(type, content, business),
      documentNumber: `${prefix}-NEW`,
    },
  });
}
