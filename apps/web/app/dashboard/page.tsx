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
        description="Explore activity across clients and documents."
      />
      <DashboardPage>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <BentoCardHighlight className="md:col-span-2 xl:col-span-1">
            <p className="text-sm font-medium opacity-90">Total invoiced</p>
            <p className="mt-3 text-3xl font-bold tracking-tight">
              {formatCurrency(MOCK_METRICS.totalInvoiced)}
            </p>
            <p className="mt-2 text-xs opacity-80">+12% vs last quarter</p>
          </BentoCardHighlight>
          <BentoCard>
            <p className="text-sm font-medium text-muted-foreground">
              Pending estimates
            </p>
            <p className="mt-3 text-3xl font-bold">
              {MOCK_METRICS.pendingEstimates}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Awaiting client response
            </p>
          </BentoCard>
          <BentoCard>
            <p className="text-sm font-medium text-muted-foreground">
              Active clients
            </p>
            <p className="mt-3 text-3xl font-bold">
              {MOCK_METRICS.activeClients}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">2 new this month</p>
          </BentoCard>
          <BentoCard>
            <p className="text-sm font-medium text-muted-foreground">Drafts</p>
            <p className="mt-3 text-3xl font-bold">{MOCK_METRICS.draftsCount}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Ready to send
            </p>
          </BentoCard>
        </div>

        <BentoCard className="mt-6">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Recent documents</h2>
              <p className="text-sm text-muted-foreground">
                Latest updates across all clients
              </p>
            </div>
            <Link
              href="/dashboard/docs"
              className="text-sm font-medium text-primary hover:underline"
            >
              View all docs →
            </Link>
          </div>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="px-2 pb-3 font-medium">Document</th>
                  <th className="px-2 pb-3 font-medium">Amount</th>
                  <th className="px-2 pb-3 font-medium">Status</th>
                  <th className="px-2 pb-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((doc) => (
                  <tr
                    key={doc.id}
                    className="border-b border-border/60 last:border-0"
                  >
                    <td className="px-2 py-4">
                      <Link
                        href={`/dashboard/docs/${doc.id}`}
                        className="font-medium hover:underline"
                      >
                        {doc.title}
                      </Link>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                        {doc.number}
                      </p>
                    </td>
                    <td className="px-2 py-4">
                      {doc.amount > 0 ? formatCurrency(doc.amount) : '—'}
                    </td>
                    <td className="px-2 py-4">
                      <StatusBadge status={doc.status} />
                    </td>
                    <td className="px-2 py-4 text-muted-foreground">
                      {doc.updatedAt}
                    </td>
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
