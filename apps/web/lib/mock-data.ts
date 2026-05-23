import { DocumentType } from '@repo/shared';

import {
  computeDocumentAmount,
  defaultAgreementFields,
  defaultEstimateFields,
  defaultInvoiceFields,
  defaultOnboardingFields,
  defaultProposalFields,
  defaultFieldsForType,
} from './document-fields';
import type { Client, DashboardMetrics, DocumentRecord } from './types';

export const MOCK_USER = {
  name: 'Alex Rivera',
  businessName: 'Rivera Studio',
  email: 'alex@riverastudio.dev',
};

export const MOCK_METRICS: DashboardMetrics = {
  totalInvoiced: 42850,
  pendingEstimates: 3,
  activeClients: 12,
  draftsCount: 5,
};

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

export const MOCK_DOCUMENTS: DocumentRecord[] = [
  {
    id: 'doc-1',
    type: DocumentType.INVOICE,
    clientId: 'client-1',
    title: 'January retainer',
    number: 'INV-000124',
    status: 'paid',
    amount: 6300,
    issuedAt: '2026-01-15',
    dueAt: '2026-02-14',
    updatedAt: '2026-01-20',
    fields: {
      ...defaultInvoiceFields(),
      contractReference: 'SOW-KB-2025-08',
      lineItems: [
        {
          id: 'li-1',
          description: 'January retainer — design & dev',
          quantity: 1,
          unitPrice: 6300,
        },
      ],
    },
  },
  {
    id: 'doc-2',
    type: DocumentType.INVOICE,
    clientId: 'client-1',
    title: 'Sprint 4 delivery',
    number: 'INV-000131',
    status: 'open',
    amount: 4800,
    issuedAt: '2026-05-01',
    dueAt: '2026-05-31',
    updatedAt: '2026-05-02',
    fields: defaultInvoiceFields(),
  },
  {
    id: 'doc-3',
    type: DocumentType.ESTIMATE,
    clientId: 'client-1',
    title: 'Mobile app phase 2',
    number: 'EST-000088',
    status: 'sent',
    amount: 14200,
    issuedAt: '2026-04-20',
    dueAt: '2026-05-20',
    updatedAt: '2026-04-22',
    fields: defaultEstimateFields(),
  },
  {
    id: 'doc-4',
    type: DocumentType.PROPOSAL,
    clientId: 'client-1',
    title: 'Brand site redesign',
    number: 'PROP-000041',
    status: 'draft',
    amount: 12500,
    issuedAt: '2026-05-10',
    updatedAt: '2026-05-18',
    fields: defaultProposalFields(),
  },
  {
    id: 'doc-5',
    type: DocumentType.AGREEMENT,
    clientId: 'client-1',
    title: 'Master services agreement',
    number: 'AGR-000012',
    status: 'signed',
    amount: 0,
    issuedAt: '2025-11-01',
    updatedAt: '2025-11-05',
    fields: defaultAgreementFields(),
  },
  {
    id: 'doc-6',
    type: DocumentType.ONBOARDING,
    clientId: 'client-1',
    title: 'Kickoff checklist',
    number: 'ONB-000003',
    status: 'accepted',
    amount: 0,
    issuedAt: '2025-11-06',
    updatedAt: '2025-11-08',
    fields: defaultOnboardingFields(),
  },
  {
    id: 'doc-7',
    type: DocumentType.INVOICE,
    clientId: 'client-2',
    title: 'API integration',
    number: 'INV-000118',
    status: 'past_due',
    amount: 3600,
    issuedAt: '2026-03-01',
    dueAt: '2026-03-31',
    updatedAt: '2026-04-05',
    fields: {
      ...defaultInvoiceFields(),
      contractReference: 'NW-API-2026',
      lineItems: [
        {
          id: 'li-1',
          description: 'API integration milestone',
          quantity: 1,
          unitPrice: 3600,
        },
      ],
    },
  },
  {
    id: 'doc-8',
    type: DocumentType.ESTIMATE,
    clientId: 'client-2',
    title: 'Data pipeline',
    number: 'EST-000076',
    status: 'draft',
    amount: 8900,
    issuedAt: '2026-05-12',
    updatedAt: '2026-05-12',
    fields: {
      ...defaultEstimateFields(),
      projectReference: 'Analytics pipeline',
      lineItems: [
        {
          id: 'li-1',
          description: 'Pipeline design & implementation',
          quantity: 1,
          unitPrice: 8900,
        },
      ],
    },
  },
  {
    id: 'doc-9',
    type: DocumentType.PROPOSAL,
    clientId: 'client-3',
    title: 'Design system audit',
    number: 'PROP-000039',
    status: 'sent',
    amount: 4500,
    issuedAt: '2026-05-05',
    updatedAt: '2026-05-06',
    fields: {
      ...defaultProposalFields(),
      problemStatement: 'Inconsistent components slowing delivery.',
      investmentSummary: 'Total: $4,500',
      pricingLineItems: [
        {
          id: 'li-1',
          description: 'Audit + recommendations',
          quantity: 1,
          unitPrice: 4500,
        },
      ],
    },
  },
  {
    id: 'doc-10',
    type: DocumentType.INVOICE,
    clientId: 'client-4',
    title: 'CRM dashboard',
    number: 'INV-000127',
    status: 'paid',
    amount: 7200,
    issuedAt: '2026-02-10',
    dueAt: '2026-03-12',
    updatedAt: '2026-02-28',
    fields: {
      ...defaultInvoiceFields(),
      contractReference: 'STEAD-CRM-V1',
      lineItems: [
        {
          id: 'li-1',
          description: 'CRM dashboard v1',
          quantity: 1,
          unitPrice: 7200,
        },
      ],
    },
  },
];

export function getClientById(id: string): Client | undefined {
  return MOCK_CLIENTS.find((c) => c.id === id);
}

export function getDocumentById(id: string): DocumentRecord | undefined {
  return MOCK_DOCUMENTS.find((d) => d.id === id);
}

export function getDocumentsForClient(clientId: string): DocumentRecord[] {
  return MOCK_DOCUMENTS.filter((d) => d.clientId === clientId);
}

export function createBlankDocument(
  type: DocumentType,
  clientId?: string,
): DocumentRecord {
  const prefix =
    type === DocumentType.INVOICE
      ? 'INV'
      : type === DocumentType.ESTIMATE
        ? 'EST'
        : type === DocumentType.PROPOSAL
          ? 'PROP'
          : type === DocumentType.AGREEMENT
            ? 'AGR'
            : 'ONB';
  const id = `doc-new-${Date.now()}`;
  const today = new Date().toISOString().slice(0, 10);
  const fields = defaultFieldsForType(type);
  const base = {
    id,
    clientId: clientId ?? 'client-1',
    title: `New ${type}`,
    number: `${prefix}-NEW`,
    status: 'draft' as const,
    issuedAt: today,
    dueAt: today,
    updatedAt: today,
    fields,
  };

  const doc = { ...base, type, fields } as DocumentRecord;
  return { ...doc, amount: computeDocumentAmount(doc) };
}
