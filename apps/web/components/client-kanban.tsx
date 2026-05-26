'use client';

import Link from 'next/link';

import { StatusBadge } from '@/components/status-badge';
import {
  DOCUMENT_TYPE_META,
  KANBAN_COLUMN_HEADER_CLASS,
} from '@/lib/document-config';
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
            className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/80 bg-card-solid shadow-[var(--shadow-card)]"
          >
            <div className={`rounded-t-2xl px-5 py-4 ${KANBAN_COLUMN_HEADER_CLASS}`}>
              <h3 className="text-sm font-semibold text-ink">{meta.plural}</h3>
              <p className="text-xs text-ink-muted">
                {columnDocs.length} document{columnDocs.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-3">
              {columnDocs.length === 0 ? (
                <p className="px-2 py-6 text-center text-xs text-ink-muted">
                  No {meta.plural.toLowerCase()} yet
                </p>
              ) : (
                columnDocs.map((doc) => (
                  <Link
                    key={doc.id}
                    href={`/dashboard/docs/${doc.id}`}
                    className="kanban-card block rounded-2xl border border-border/60 bg-card-cream/80 p-4 transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium leading-snug text-ink">
                        {doc.title}
                      </p>
                      <StatusBadge status={doc.status} />
                    </div>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {doc.metadata.documentNumber}
                    </p>
                    {doc.metadata.totalAmount > 0 ? (
                      <p className="mt-2 text-sm font-semibold text-ink">
                        {formatCurrency(doc.metadata.totalAmount)}
                      </p>
                    ) : null}
                    <p className="mt-1 text-xs text-ink-muted">
                      {formatDateRange(
                        doc.metadata.issueDate,
                        doc.metadata.dueDate,
                      )}
                    </p>
                  </Link>
                ))
              )}
              <Link
                href={`/dashboard/docs/new/${type}?clientId=${client.id}`}
                className="mt-1 rounded-xl border border-dashed border-border/80 py-2.5 text-center text-xs font-medium text-ink-muted transition-colors hover:border-ink/20 hover:bg-ink/[0.03] hover:text-ink"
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
