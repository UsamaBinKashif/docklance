import Link from 'next/link';

import { BentoCard } from '@/components/bento-card';
import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import {
  DOC_CREATE_OPTIONS,
  DOCUMENT_TYPE_META,
} from '@/lib/document-config';

export default function DocsHubPage() {
  return (
    <>
      <DashboardHeader
        title="Docs"
        description="Each type has dedicated fields — invoices bill for work, proposals sell the project."
      />
      <DashboardPage>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {DOC_CREATE_OPTIONS.map((type) => {
            const meta = DOCUMENT_TYPE_META[type];
            return (
              <Link key={type} href={`/dashboard/docs/new/${type}`}>
                <BentoCard className="flex h-full flex-col transition-shadow hover:shadow-lg">
                  <h3 className="text-lg font-semibold text-ink">
                    {meta.createLabel}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                    {meta.description}
                  </p>
                  <span className="mt-6 text-sm font-semibold text-ink">
                    Start template →
                  </span>
                </BentoCard>
              </Link>
            );
          })}
        </div>
      </DashboardPage>
    </>
  );
}
