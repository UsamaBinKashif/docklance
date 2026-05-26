import Link from 'next/link';

import { BentoCard } from '@/components/bento-card';
import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { StatusBadge } from '@/components/status-badge';
import {
  getBusinessById,
  getClientById,
  getDocumentsForProject,
  MOCK_PROJECTS,
} from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function ProjectsPage() {
  return (
    <>
      <DashboardHeader
        title="Projects"
        description="Group work by client and business. Create invoices, proposals, and contracts inside a project."
      />
      <DashboardPage>
        <div className="space-y-4">
          {MOCK_PROJECTS.map((project) => {
            const client = getClientById(project.clientId);
            const business = getBusinessById(project.businessId);
            const docs = getDocumentsForProject(project.id);
            const invoiced = docs
              .filter((d) => d.type === 'invoice')
              .reduce((sum, d) => sum + d.metadata.totalAmount, 0);

            return (
              <BentoCard key={project.id} className="p-0 overflow-hidden">
                <div className="flex flex-col gap-4 border-b border-border/60 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-7">
                  <div>
                    <Link
                      href={`/dashboard/projects/${project.id}`}
                      className="text-lg font-semibold text-ink hover:underline"
                    >
                      {project.name}
                    </Link>
                    <p className="mt-1 text-sm text-ink-muted">
                      {client?.company ?? 'Client'} ·{' '}
                      <span className="font-medium text-ink">
                        {business?.name}
                      </span>
                    </p>
                    {project.description ? (
                      <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                        {project.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-card-cream px-3 py-1 text-xs font-medium capitalize text-ink-muted">
                      {project.status}
                    </span>
                    <span className="text-sm text-ink-muted">
                      {docs.length} doc{docs.length === 1 ? '' : 's'}
                    </span>
                    {invoiced > 0 ? (
                      <span className="text-sm font-semibold text-ink">
                        {formatCurrency(invoiced)} invoiced
                      </span>
                    ) : null}
                  </div>
                </div>
                {docs.length > 0 ? (
                  <ul className="divide-y divide-border/50 px-6 md:px-7">
                    {docs.slice(0, 4).map((doc) => (
                      <li
                        key={doc.id}
                        className="flex flex-wrap items-center justify-between gap-2 py-3"
                      >
                        <Link
                          href={`/dashboard/docs/${doc.id}`}
                          className="font-medium text-ink hover:underline"
                        >
                          {doc.title}
                        </Link>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={doc.status} />
                          <span className="font-mono text-xs text-ink-muted">
                            {doc.metadata.documentNumber}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-6 py-4 text-sm text-ink-muted md:px-7">
                    No documents yet.
                  </p>
                )}
              </BentoCard>
            );
          })}
        </div>
      </DashboardPage>
    </>
  );
}
