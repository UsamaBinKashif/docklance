import Link from 'next/link';

import { BentoCard, BentoCardHighlight } from '@/components/bento-card';
import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { StatusBadge } from '@/components/status-badge';
import { MOCK_DOCUMENTS, MOCK_METRICS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPageRoute() {
  const recent = [...MOCK_DOCUMENTS]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return (
    <>
      <DashboardHeader
        title="Dashboard"
        description="Explore information and activity about your clients and documents."
        showStats
      />
      <DashboardPage>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <BentoCardHighlight className="xl:col-span-1">
            <p className="text-sm font-medium opacity-80">Total invoiced</p>
            <p className="mt-4 text-4xl font-semibold tracking-tight">
              {formatCurrency(MOCK_METRICS.totalInvoiced)}
            </p>
            <p className="mt-3 text-xs opacity-70">+12% vs last quarter</p>
          </BentoCardHighlight>
          <BentoCard>
            <p className="text-sm font-medium text-ink-muted">Pending estimates</p>
            <p className="mt-4 text-4xl font-semibold text-ink">
              {MOCK_METRICS.pendingEstimates}
            </p>
            <p className="mt-3 text-xs text-ink-muted">Awaiting response</p>
          </BentoCard>
          <BentoCard>
            <p className="text-sm font-medium text-ink-muted">Active clients</p>
            <p className="mt-4 text-4xl font-semibold text-ink">
              {MOCK_METRICS.activeClients}
            </p>
            <p className="mt-3 text-xs text-ink-muted">2 new this month</p>
          </BentoCard>
          <BentoCard>
            <p className="text-sm font-medium text-ink-muted">Drafts</p>
            <p className="mt-4 text-4xl font-semibold text-ink">
              {MOCK_METRICS.draftsCount}
            </p>
            <p className="mt-3 text-xs text-ink-muted">Ready to send</p>
          </BentoCard>
        </div>

        <BentoCard className="mt-6 p-0 overflow-hidden">
          <div className="border-b border-border/60 px-6 py-5 md:px-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-ink">Recent documents</h2>
                <p className="text-sm text-ink-muted">
                  Latest updates across all clients
                </p>
              </div>
              <Link
                href="/dashboard/docs"
                className="text-sm font-semibold text-ink hover:underline"
              >
                View all →
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto px-4 md:px-5">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="text-left text-ink-muted">
                  <th className="px-3 py-4 font-medium">Document</th>
                  <th className="px-3 py-4 font-medium">Amount</th>
                  <th className="px-3 py-4 font-medium">Status</th>
                  <th className="px-3 py-4 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((doc) => (
                  <tr key={doc.id} className="ui-table-row">
                    <td className="px-3 py-4">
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
                    <td className="px-3 py-4 font-medium text-ink">
                      {doc.metadata.totalAmount > 0
                        ? formatCurrency(doc.metadata.totalAmount)
                        : '—'}
                    </td>
                    <td className="px-3 py-4">
                      <StatusBadge status={doc.status} />
                    </td>
                    <td className="px-3 py-4 text-ink-muted">{doc.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </BentoCard>
      </DashboardPage>
    </>
  );
}
