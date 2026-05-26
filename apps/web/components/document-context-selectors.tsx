'use client';

import {
  getBusinessById,
  getProjectById,
  getProjectsForClient,
  MOCK_BUSINESSES,
  MOCK_CLIENTS,
} from '@/lib/mock-data';
import { partyFromBusiness, partyFromClient } from '@/lib/document-content';
import type { DocumentRecord } from '@/lib/types';
import { cn } from '@/lib/utils';

const selectClass = 'ui-input-box mt-2';

export function DocumentContextSelectors({
  doc,
  clientId,
  businessId,
  projectId,
  onClientChange,
  onBusinessChange,
  onProjectChange,
}: {
  doc: DocumentRecord;
  clientId: string;
  businessId: string;
  projectId: string;
  onClientChange: (clientId: string) => void;
  onBusinessChange: (businessId: string, nextDoc: DocumentRecord) => void;
  onProjectChange: (projectId: string) => void;
}) {
  const projects = getProjectsForClient(clientId).filter(
    (p) => p.businessId === businessId,
  );

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-ink">Business (From)</label>
        <select
          value={businessId}
          onChange={(e) => {
            const nextBiz = getBusinessById(e.target.value);
            const client = MOCK_CLIENTS.find((c) => c.id === clientId);
            if (!nextBiz || !client) return;
            let nextDoc = {
              ...doc,
              businessId: nextBiz.id,
              metadata: {
                ...doc.metadata,
                logoUrl: nextBiz.logoUrl,
                currency: nextBiz.defaultCurrency,
              },
            } as DocumentRecord;
            if (nextDoc.type === 'invoice') {
              nextDoc = {
                ...nextDoc,
                content: {
                  ...nextDoc.content,
                  sender: partyFromBusiness(nextBiz),
                  currency: nextBiz.defaultCurrency,
                  logoUrl: nextBiz.logoUrl,
                  paymentInstructions:
                    nextBiz.paymentInstructions ??
                    nextDoc.content.paymentInstructions,
                },
              };
            } else if (nextDoc.type === 'estimate') {
              nextDoc = {
                ...nextDoc,
                content: {
                  ...nextDoc.content,
                  sender: partyFromBusiness(nextBiz),
                  currency: nextBiz.defaultCurrency,
                },
              };
            }
            onBusinessChange(nextBiz.id, nextDoc);
          }}
          className={selectClass}
        >
          {MOCK_BUSINESSES.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
              {b.isDefault ? ' (default)' : ''}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-ink-muted">
          Logo, currency, and sender block come from this business.
        </p>
      </div>

      <div>
        <label className="text-sm font-medium text-ink">Client (Bill to)</label>
        <select
          value={clientId}
          onChange={(e) => onClientChange(e.target.value)}
          className={selectClass}
        >
          {MOCK_CLIENTS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} — {c.company}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-ink">Project</label>
        <select
          value={projectId}
          onChange={(e) => onProjectChange(e.target.value)}
          className={cn(selectClass, !projects.length && 'opacity-60')}
        >
          <option value="">No project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        {!projects.length ? (
          <p className="mt-1.5 text-xs text-ink-muted">
            No projects for this client + business.{' '}
            <a href="/dashboard/projects" className="font-medium text-ink underline">
              Create one
            </a>
          </p>
        ) : projectId ? (
          <p className="mt-1.5 text-xs text-ink-muted">
            {getProjectById(projectId)?.description ?? 'Linked project'}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function applyClientToDocument(
  doc: DocumentRecord,
  clientId: string,
): DocumentRecord {
  const client = MOCK_CLIENTS.find((c) => c.id === clientId);
  if (!client) return doc;
  const recipient = partyFromClient(client);
  if (doc.type === 'invoice') {
    return {
      ...doc,
      recipientId: clientId,
      content: { ...doc.content, recipient },
    };
  }
  if (doc.type === 'estimate') {
    return {
      ...doc,
      recipientId: clientId,
      content: { ...doc.content, recipient },
    };
  }
  if (doc.type === 'onboarding') {
    return {
      ...doc,
      recipientId: clientId,
      content: {
        ...doc.content,
        clientName: client.name,
      },
    };
  }
  if (doc.type === 'proposal') {
    return {
      ...doc,
      recipientId: clientId,
      content: {
        ...doc.content,
        clientInfo: `${client.name} · ${client.email}\n${client.company}`,
      },
    };
  }
  return { ...doc, recipientId: clientId };
}
