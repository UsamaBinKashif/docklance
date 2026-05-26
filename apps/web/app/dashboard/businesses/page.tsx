import Link from 'next/link';

import { BentoCard } from '@/components/bento-card';
import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { MOCK_BUSINESSES, MOCK_PROJECTS } from '@/lib/mock-data';

export default function BusinessesPage() {
  return (
    <>
      <DashboardHeader
        title="Businesses"
        description="Separate brands under one account — each has its own logo, tax ID, and payment details on documents."
      />
      <DashboardPage>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {MOCK_BUSINESSES.map((biz) => {
            const projectCount = MOCK_PROJECTS.filter(
              (p) => p.businessId === biz.id,
            ).length;
            return (
              <BentoCard key={biz.id}>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#ffd24d]/25 text-sm font-bold text-[#3a2d09]"
                    title={biz.name}
                  >
                    {biz.name.slice(0, 2).toUpperCase()}
                  </div>
                  {biz.isDefault ? (
                    <span className="rounded-full bg-[#ffd24d]/35 px-2.5 py-0.5 text-xs font-medium text-[#3a2d09]">
                      Default
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ink">{biz.name}</h2>
                {biz.legalName ? (
                  <p className="text-sm text-ink-muted">{biz.legalName}</p>
                ) : null}
                <p className="mt-2 text-sm text-ink-muted">{biz.email}</p>
                <p className="mt-1 text-xs text-ink-muted">
                  {biz.defaultCurrency}
                  {biz.taxId ? ` · ${biz.taxId}` : ''}
                </p>
                <p className="mt-4 text-xs text-ink-muted">
                  {projectCount} project{projectCount === 1 ? '' : 's'}
                </p>
                <Link
                  href="/dashboard/projects"
                  className="mt-4 inline-block text-sm font-semibold text-ink hover:underline"
                >
                  View projects →
                </Link>
              </BentoCard>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-ink-muted">
          CRUD for businesses ships with the API — see{' '}
          <code className="rounded bg-card-cream px-1.5 py-0.5">docs/notes.md</code>
        </p>
      </DashboardPage>
    </>
  );
}
