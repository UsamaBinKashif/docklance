import { notFound } from 'next/navigation';

import { BackLink, DashboardHeader } from '@/components/dashboard-header';
import { DocumentEditor } from '@/components/document-editor';
import { DOCUMENT_TYPE_META } from '@/lib/document-config';
import { getDocumentById } from '@/lib/mock-data';

export default async function EditDocumentPage({
  params,
}: {
  params: Promise<{ docId: string }>;
}) {
  const { docId } = await params;
  const document = getDocumentById(docId);

  if (!document) {
    notFound();
  }

  const meta = DOCUMENT_TYPE_META[document.type];

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <DashboardHeader
        title={`Edit ${meta.label.toLowerCase()}`}
        description={`${document.metadata.documentNumber} · ${document.title}`}
      />
      <div className="px-6 pt-2">
        <BackLink href={`/dashboard/clients/${document.recipientId}`}>
          Back to client board
        </BackLink>
      </div>
      <DocumentEditor initialDocument={document} />
    </div>
  );
}
