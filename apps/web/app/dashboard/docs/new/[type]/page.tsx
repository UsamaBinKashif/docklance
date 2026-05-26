import { notFound } from 'next/navigation';

import { DocumentType } from '@repo/shared';

import { BackLink, DashboardHeader } from '@/components/dashboard-header';
import { DocumentEditor } from '@/components/document-editor';
import { DOCUMENT_TYPE_META } from '@/lib/document-config';
import { createBlankDocument } from '@/lib/mock-data';

const VALID_TYPES = new Set<string>(Object.values(DocumentType));

export default async function NewDocumentPage({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>;
  searchParams: Promise<{
    clientId?: string;
    businessId?: string;
    projectId?: string;
  }>;
}) {
  const { type } = await params;
  const { clientId, businessId, projectId } = await searchParams;

  if (!VALID_TYPES.has(type)) {
    notFound();
  }

  const docType = type as DocumentType;
  const meta = DOCUMENT_TYPE_META[docType];
  const document = createBlankDocument(docType, {
    clientId,
    businessId,
    projectId,
  });

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <DashboardHeader
        title={meta.createLabel}
        description={meta.description}
      />
      <div className="px-6 pt-2">
        <BackLink href="/dashboard/docs">All doc types</BackLink>
      </div>
      <DocumentEditor initialDocument={document} />
    </div>
  );
}
