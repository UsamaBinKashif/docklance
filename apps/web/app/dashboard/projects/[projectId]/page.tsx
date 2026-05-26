import Link from 'next/link';
import { notFound } from 'next/navigation';

import { DocumentType } from '@repo/shared';

import { BentoCard } from '@/components/bento-card';
import {
  BackLink,
  DashboardHeader,
  PrimaryLinkButton,
} from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { StatusBadge } from '@/components/status-badge';
import { DOCUMENT_TYPE_META, DOC_CREATE_OPTIONS } from '@/lib/document-config';
import {
  getBusinessById,
  getClientById,
  getDocumentsForProject,
  getProjectById,
} from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = getProjectById(projectId);
  if (!project) notFound();

  const client = getClientById(project.clientId);
  const business = getBusinessById(project.businessId);
  const documents = getDocumentsForProject(projectId);

  return (
    <>
      <DashboardHeader
        title={project.name}
        description={`${client?.company ?? 'Client'} · ${business?.name ?? 'Business'}`}
        action={
          <PrimaryLinkButton
            href={`/dashboard/docs/new/invoice?clientId=${project.clientId}&businessId=${project.businessId}&projectId=${project.id}`}
          >
            New document
          </PrimaryLinkButton>
        }
      />
      <DashboardPage>
        <BackLink href="/dashboard/projects">All projects</BackLink>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DOC_CREATE_OPTIONS.map((type) => {
            const meta = DOCUMENT_TYPE_META[type];
            return (
              <Link
                key={type}
                href={`/dashboard/docs/new/${type}?clientId=${project.clientId}&businessId=${project.businessId}&projectId=${project.id}`}
                className="rounded-2xl border border-border/80 bg-card-cream/80 px-4 py-3 text-center text-sm font-medium text-ink transition-colors hover:border-[#ffd24d]/50 hover:bg-[#ffd24d]/10"
              >
                + {meta.label}
              </Link>
            );
          })}
        </div>

        <BentoCard className="p-0 overflow-hidden">
          <div className="border-b border-border/60 px-6 py-5 md:px-7">
            <h2 className="text-lg font-semibold text-ink">Project documents</h2>
            <p className="text-sm text-ink-muted">
              All types scoped to this project and {business?.name} branding
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="text-left text-ink-muted">
                  <th className="px-6 py-4 font-medium md:px-7">Document</th>
                  <th className="px-3 py-4 font-medium">Type</th>
                  <th className="px-3 py-4 font-medium">Amount</th>
                  <th className="px-3 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.id} className="ui-table-row">
                    <td className="px-6 py-4 md:px-7">
                      <Link
                        href={`/dashboard/docs/${doc.id}`}
                        className="font-semibold text-ink hover:underline"
                      >
                        {doc.title}
                      </Link>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted">
                        {doc.metadata.documentNumber}
                      </p>
                    </td>
                    <td className="px-3 py-4 capitalize text-ink-muted">
                      {doc.type === DocumentType.ONBOARDING
                        ? 'onboarding'
                        : doc.type}
                    </td>
                    <td className="px-3 py-4 font-medium text-ink">
                      {doc.metadata.totalAmount > 0
                        ? formatCurrency(doc.metadata.totalAmount)
                        : '—'}
                    </td>
                    <td className="px-3 py-4">
                      <StatusBadge status={doc.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {documents.length === 0 ? (
              <p className="px-6 py-8 text-sm text-ink-muted md:px-7">
                No documents in this project yet. Use the shortcuts above.
              </p>
            ) : null}
          </div>
        </BentoCard>
      </DashboardPage>
    </>
  );
}
