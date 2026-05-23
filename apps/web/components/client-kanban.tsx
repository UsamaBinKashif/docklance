'use client';

import Link from 'next/link';

import { StatusBadge } from '@/components/status-badge';
import { DOCUMENT_TYPE_META } from '@/lib/document-config';
import { DocumentType } from '@repo/shared';
import type { Client, DocumentRecord } from '@/lib/types';
import { formatCurrency, formatDateRange } from '@/lib/utils';

const KANBAN_TYPES = [
  DocumentType.INVOICE,
  DocumentType.ESTIMATE,
  DocumentType.PROPOSAL,
  DocumentType.AGREEMENT,
  DocumentType.ONBOARDING,
] as const;

export function ClientKanban({
  client,
  documents,
}: {
  client: Client;
  documents: DocumentRecord[];
}) {
  return (
    <div className="flex gap-5 overflow-x-auto pb-2">
      {KANBAN_TYPES.map((type) => {
        const meta = DOCUMENT_TYPE_META[type];
        const columnDocs = documents.filter((d) => d.type === type);
        return (
          <div
            key={type}
            className="flex w-[300px] shrink-0 flex-col rounded-2xl border border-border/80 bg-card shadow-sm"
          >
            <div
              className={`rounded-t-2xl border-b px-5 py-4 ${meta.columnClass}`}
            >
              <h3 className="text-sm font-semibold">{meta.plural}</h3>
              <p className="text-xs text-muted-foreground">
                {columnDocs.length} document{columnDocs.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-3">
              {columnDocs.length === 0 ? (
                <p className="px-2 py-6 text-center text-xs text-muted-foreground">
                  No {meta.plural.toLowerCase()} yet
                </p>
              ) : (
                columnDocs.map((doc) => (
                  <Link
                    key={doc.id}
                    href={`/dashboard/docs/${doc.id}`}
                    className="block rounded-xl border border-border/80 bg-background p-4 transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium leading-snug">
                        {doc.title}
                      </p>
                      <StatusBadge status={doc.status} />
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {doc.number}
                    </p>
                    {doc.amount > 0 ? (
                      <p className="mt-2 text-sm font-semibold">
                        {formatCurrency(doc.amount)}
                      </p>
                    ) : null}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatDateRange(doc.issuedAt, doc.dueAt)}
                    </p>
                  </Link>
                ))
              )}
              <Link
                href={`/dashboard/docs/new/${type}?clientId=${client.id}`}
                className="mt-1 rounded-lg border border-dashed border-border py-2 text-center text-xs font-medium text-muted-foreground hover:border-primary hover:text-foreground"
              >
                + Add {meta.label.toLowerCase()}
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
