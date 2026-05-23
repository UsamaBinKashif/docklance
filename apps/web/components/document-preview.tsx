'use client';

import { DocumentType } from '@repo/shared';

import { DOCUMENT_TYPE_META } from '@/lib/document-config';
import { computeDocumentAmount, getLineItemsFromDoc } from '@/lib/document-fields';
import { MOCK_USER } from '@/lib/mock-data';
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

function LineItemsTable({ items }: { items: ReturnType<typeof getLineItemsFromDoc> }) {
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
  const lineItems = getLineItemsFromDoc(document);
  const subtotal = lineItems ? lineItemsTotal(lineItems) : 0;
  const total = computeDocumentAmount(document);

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-border/80 bg-card p-8 shadow-md">
      <div className="flex items-start justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-lg font-bold">{MOCK_USER.businessName}</p>
          <p className="text-xs text-muted-foreground">{MOCK_USER.email}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold tracking-tight">{meta.label}</p>
          <p className="font-mono text-sm text-muted-foreground">
            {document.number}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            From
          </p>
          <p className="mt-1.5 font-medium">{MOCK_USER.businessName}</p>
          <p className="text-muted-foreground">{MOCK_USER.email}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            To
          </p>
          <p className="mt-1.5 font-medium">{client.name}</p>
          <p className="text-muted-foreground">{client.email}</p>
          <p className="text-muted-foreground">{client.company}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {formatDateRange(document.issuedAt, document.dueAt)}
      </p>

      {document.type === DocumentType.INVOICE && (
        <>
          <PreviewSection title="Reference">
            {document.fields.contractReference || '—'}
          </PreviewSection>
          <LineItemsTable items={lineItems} />
          {subtotal > 0 && (
            <div className="mt-4 flex justify-end border-t border-border pt-4 text-right">
              {document.fields.taxRatePercent > 0 && (
                <p className="text-sm text-muted-foreground">
                  Tax ({document.fields.taxRatePercent}%):{' '}
                  {formatCurrency(subtotal * (document.fields.taxRatePercent / 100))}
                </p>
              )}
              <p className="text-lg font-bold">Total {formatCurrency(total)}</p>
            </div>
          )}
          <PreviewSection title="Payment">
            <p className="whitespace-pre-wrap">
              {document.fields.paymentInstructions}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Terms: {document.fields.paymentTerms}
            </p>
            {document.fields.lateFeePolicy && (
              <p className="mt-2 text-xs">{document.fields.lateFeePolicy}</p>
            )}
          </PreviewSection>
          {document.fields.taxIdentifier && (
            <PreviewSection title="Tax ID">
              {document.fields.taxIdentifier}
            </PreviewSection>
          )}
          {document.fields.footerNotes && (
            <p className="mt-4 text-xs text-muted-foreground whitespace-pre-wrap">
              {document.fields.footerNotes}
            </p>
          )}
        </>
      )}

      {document.type === DocumentType.ESTIMATE && (
        <>
          <PreviewSection title="Project">
            {document.fields.projectReference}
          </PreviewSection>
          <LineItemsTable items={lineItems} />
          {subtotal > 0 && (
            <p className="mt-4 text-right text-lg font-bold">
              Estimated total {formatCurrency(total)}
            </p>
          )}
          <PreviewSection title="Validity">
            {document.fields.validityNote}
          </PreviewSection>
          <PreviewSection title="Assumptions">
            <p className="whitespace-pre-wrap text-muted-foreground">
              {document.fields.assumptions}
            </p>
          </PreviewSection>
          <PreviewSection title="Exclusions">
            <p className="whitespace-pre-wrap text-muted-foreground">
              {document.fields.exclusions}
            </p>
          </PreviewSection>
          <PreviewSection title="Deposit">
            {document.fields.depositTerms}
          </PreviewSection>
        </>
      )}

      {document.type === DocumentType.PROPOSAL && (
        <>
          <PreviewSection title="The challenge">
            <p className="whitespace-pre-wrap">
              {document.fields.problemStatement}
            </p>
          </PreviewSection>
          <PreviewSection title="Approach">
            <p className="whitespace-pre-wrap">{document.fields.approach}</p>
          </PreviewSection>
          <PreviewSection title="Deliverables">
            <p className="whitespace-pre-wrap">{document.fields.deliverables}</p>
          </PreviewSection>
          <PreviewSection title="Timeline">
            <p className="whitespace-pre-wrap">{document.fields.timelinePhases}</p>
          </PreviewSection>
          <LineItemsTable items={lineItems} />
          <PreviewSection title="Investment">
            {document.fields.investmentSummary}
          </PreviewSection>
          {document.fields.whyYou && (
            <PreviewSection title="Why us">
              <p className="whitespace-pre-wrap">{document.fields.whyYou}</p>
            </PreviewSection>
          )}
          <PreviewSection title="Next steps">
            {document.fields.nextSteps}
          </PreviewSection>
          {document.fields.termsRevisions && (
            <p className="mt-4 text-xs text-muted-foreground whitespace-pre-wrap">
              {document.fields.termsRevisions}
            </p>
          )}
        </>
      )}

      {document.type === DocumentType.AGREEMENT && (
        <>
          <PreviewSection title="Services">
            <p className="whitespace-pre-wrap">
              {document.fields.servicesDescription}
            </p>
          </PreviewSection>
          <PreviewSection title="Compensation">
            <p>
              {document.fields.compensationType} — {document.fields.rateOrFee}
            </p>
            <p className="mt-2 whitespace-pre-wrap text-muted-foreground">
              {document.fields.paymentSchedule}
            </p>
          </PreviewSection>
          <PreviewSection title="IP & confidentiality">
            <p className="whitespace-pre-wrap">{document.fields.ipOwnership}</p>
            <p className="mt-2 whitespace-pre-wrap text-muted-foreground">
              {document.fields.confidentiality}
            </p>
          </PreviewSection>
          <PreviewSection title="Termination">
            {document.fields.terminationNotice}
          </PreviewSection>
          <PreviewSection title="Governing law">
            {document.fields.governingLaw}
          </PreviewSection>
          {document.fields.liabilityLimit && (
            <p className="mt-4 text-xs text-muted-foreground">
              {document.fields.liabilityLimit}
            </p>
          )}
        </>
      )}

      {document.type === DocumentType.ONBOARDING && (
        <>
          <PreviewSection title="Kickoff">
            {document.fields.kickoffDate}
          </PreviewSection>
          <PreviewSection title="Billing">
            <p>{document.fields.billingContact}</p>
            <p className="mt-2 whitespace-pre-wrap text-muted-foreground">
              {document.fields.invoicingProcess}
            </p>
            {document.fields.poRequired && (
              <p className="mt-2 text-sm">PO: {document.fields.poRequired}</p>
            )}
          </PreviewSection>
          <PreviewSection title="Checklist">
            <p className="whitespace-pre-wrap">{document.fields.checklist}</p>
          </PreviewSection>
          <PreviewSection title="Deliverables (SOW)">
            <p className="whitespace-pre-wrap">
              {document.fields.sowDeliverables}
            </p>
          </PreviewSection>
          <PreviewSection title="Acceptance">
            {document.fields.acceptanceCriteria}
          </PreviewSection>
          <PreviewSection title="Access required">
            <p className="whitespace-pre-wrap">
              {document.fields.accessRequirements}
            </p>
          </PreviewSection>
        </>
      )}

      <p className="mt-10 text-center text-xs text-muted-foreground">
        {document.title} · {MOCK_USER.businessName}
      </p>
    </div>
  );
}
