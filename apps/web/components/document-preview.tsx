'use client';

import { DocumentType } from '@repo/shared';

import { DOCUMENT_TYPE_META } from '@/lib/document-config';
import { partyFromSnapshot } from '@/lib/document-adapters';
import { computeDocumentAmount, getLineItemsFromDoc } from '@/lib/document-content';
import { getBusinessById } from '@/lib/mock-data';
import type { Client, DocumentRecord } from '@/lib/types';
import { formatCurrency, formatDateRange, lineItemsTotal } from '@/lib/utils';

function PreviewSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </p>
      <div className="mt-2 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function LineItemsTable({
  items,
}: {
  items: ReturnType<typeof getLineItemsFromDoc>;
}) {
  if (!items?.some((li) => li.description || li.unitPrice > 0)) return null;
  return (
    <table className="mt-6 w-full text-sm">
      <thead>
        <tr className="border-b text-left text-xs text-muted-foreground">
          <th className="pb-2 font-medium">Description</th>
          <th className="pb-2 font-medium">Qty</th>
          <th className="pb-2 text-right font-medium">Price</th>
          <th className="pb-2 text-right font-medium">Amount</th>
        </tr>
      </thead>
      <tbody>
        {items.map((li) => (
          <tr key={li.id} className="border-b border-border/60">
            <td className="py-2.5 pr-2">{li.description || '—'}</td>
            <td className="py-2.5">{li.quantity}</td>
            <td className="py-2.5 text-right">{formatCurrency(li.unitPrice)}</td>
            <td className="py-2.5 text-right font-medium">
              {formatCurrency(li.quantity * li.unitPrice)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DocumentPreview({
  document,
  client,
}: {
  document: DocumentRecord;
  client: Client;
}) {
  const meta = DOCUMENT_TYPE_META[document.type];
  const business = getBusinessById(document.businessId);
  const lineItems = getLineItemsFromDoc(document);
  const subtotal = lineItems ? lineItemsTotal(lineItems) : 0;
  const total = computeDocumentAmount(document);
  const sender =
    document.type === 'invoice' || document.type === 'estimate'
      ? document.content.sender
      : null;
  const recipient =
    document.type === 'invoice' || document.type === 'estimate'
      ? document.content.recipient
      : null;

  return (
    <div className="mx-auto max-w-lg rounded-[var(--radius-card)] border border-border/60 bg-card-solid p-8 shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between gap-4 border-b border-border pb-6">
        <div className="flex items-start gap-3">
          {document.metadata.logoUrl ? (
            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#ffd24d]/20 text-xs font-bold text-[#3a2d09]"
              title={business?.name}
            >
              {business?.name.slice(0, 2).toUpperCase()}
            </div>
          ) : null}
          <div>
            <p className="text-lg font-bold">{business?.name ?? 'Business'}</p>
            <p className="text-xs text-muted-foreground">{business?.email}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold tracking-tight">{meta.label}</p>
          <p className="font-mono text-sm text-muted-foreground">
            {document.metadata.documentNumber}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            From
          </p>
          {sender ? (
            <p className="mt-1.5 whitespace-pre-wrap text-sm">
              {partyFromSnapshot(sender)}
            </p>
          ) : (
            <>
              <p className="mt-1.5 font-medium">{business?.name}</p>
              <p className="text-muted-foreground">{business?.email}</p>
            </>
          )}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            To
          </p>
          {recipient ? (
            <p className="mt-1.5 whitespace-pre-wrap text-sm">
              {partyFromSnapshot(recipient)}
            </p>
          ) : (
            <>
              <p className="mt-1.5 font-medium">{client.name}</p>
              <p className="text-muted-foreground">{client.email}</p>
              <p className="text-muted-foreground">{client.company}</p>
            </>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {formatDateRange(
          document.metadata.issueDate,
          document.metadata.dueDate,
        )}
      </p>

      {document.type === DocumentType.INVOICE && (
        <>
          {document.content.projectReference && (
            <PreviewSection title="Reference">
              {document.content.projectReference}
            </PreviewSection>
          )}
          <LineItemsTable items={lineItems} />
          {subtotal > 0 && (
            <div className="mt-4 flex justify-end border-t border-border pt-4 text-right">
              {document.content.taxRate != null && document.content.taxRate > 0 && (
                <p className="text-sm text-muted-foreground">
                  Tax ({document.content.taxRate}%):{' '}
                  {formatCurrency(subtotal * (document.content.taxRate / 100))}
                </p>
              )}
              <p className="text-lg font-bold">Total {formatCurrency(total)}</p>
            </div>
          )}
          <PreviewSection title="Payment">
            <p className="whitespace-pre-wrap">
              {document.content.paymentInstructions ?? '—'}
            </p>
            {document.content.lateFeePolicy && (
              <p className="mt-2 text-xs">{document.content.lateFeePolicy}</p>
            )}
          </PreviewSection>
          {document.content.notes && (
            <p className="mt-4 whitespace-pre-wrap text-xs text-muted-foreground">
              {document.content.notes}
            </p>
          )}
        </>
      )}

      {document.type === DocumentType.ESTIMATE && (
        <>
          <LineItemsTable items={lineItems} />
          {subtotal > 0 && (
            <p className="mt-4 text-right text-lg font-bold">
              Estimated total {formatCurrency(total)}
            </p>
          )}
          <PreviewSection title="Validity">
            {document.content.validityPeriod}
          </PreviewSection>
          {document.content.assumptions && (
            <PreviewSection title="Assumptions">
              <p className="whitespace-pre-wrap text-muted-foreground">
                {document.content.assumptions}
              </p>
            </PreviewSection>
          )}
          {document.content.exclusions && (
            <PreviewSection title="Exclusions">
              <p className="whitespace-pre-wrap text-muted-foreground">
                {document.content.exclusions}
              </p>
            </PreviewSection>
          )}
        </>
      )}

      {document.type === DocumentType.PROPOSAL && (
        <>
          <PreviewSection title="The challenge">
            <p className="whitespace-pre-wrap">
              {document.content.problemStatement}
            </p>
          </PreviewSection>
          <PreviewSection title="Solution">
            <p className="whitespace-pre-wrap">
              {document.content.proposedSolution}
            </p>
          </PreviewSection>
          <PreviewSection title="Deliverables">
            <p className="whitespace-pre-wrap">{document.content.deliverables}</p>
          </PreviewSection>
          <PreviewSection title="Timeline">
            <p className="whitespace-pre-wrap">{document.content.timeline}</p>
          </PreviewSection>
          <LineItemsTable items={lineItems} />
          <PreviewSection title="Investment">
            {document.content.pricingSummary}
          </PreviewSection>
          <PreviewSection title="Next steps">
            {document.content.callToAction}
          </PreviewSection>
        </>
      )}

      {document.type === DocumentType.AGREEMENT && (
        <>
          <PreviewSection title="Title">{document.content.contractTitle}</PreviewSection>
          <PreviewSection title="Scope">
            <p className="whitespace-pre-wrap">{document.content.scopeOfWork}</p>
          </PreviewSection>
          <PreviewSection title="Payment">
            <p className="whitespace-pre-wrap">{document.content.paymentTerms}</p>
          </PreviewSection>
          <PreviewSection title="Deliverables">
            <p className="whitespace-pre-wrap">{document.content.deliverables}</p>
          </PreviewSection>
          <PreviewSection title="Jurisdiction">
            {document.content.jurisdiction}
          </PreviewSection>
        </>
      )}

      {document.type === DocumentType.ONBOARDING && (
        <>
          <PreviewSection title="Welcome">
            {document.content.welcomeTitle}
          </PreviewSection>
          <PreviewSection title="Overview">
            <p className="whitespace-pre-wrap">{document.content.projectOverview}</p>
          </PreviewSection>
          <PreviewSection title="Next steps">
            <p className="whitespace-pre-wrap">{document.content.nextSteps}</p>
          </PreviewSection>
          <PreviewSection title="Channels">
            {document.content.communicationChannels}
          </PreviewSection>
          <PreviewSection title="Tools">
            {document.content.toolsUsed.join(', ')}
          </PreviewSection>
        </>
      )}

      <p className="mt-10 text-center text-xs text-muted-foreground">
        {document.title} · {business?.name}
      </p>
    </div>
  );
}
