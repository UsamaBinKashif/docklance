import Link from 'next/link';

import { BentoCard } from '@/components/bento-card';
import {
  DashboardHeader,
  PageToolbar,
  PrimaryLinkButton,
  SecondaryLinkButton,
} from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { MOCK_CLIENTS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function ClientsPage() {
  return (
    <>
      <DashboardHeader title="Clients" />
      <DashboardPage>
        <PageToolbar searchPlaceholder="Search clients…">
          <SecondaryLinkButton href="/dashboard/clients">Directory</SecondaryLinkButton>
          <PrimaryLinkButton href="/dashboard/docs">+ Create doc</PrimaryLinkButton>
        </PageToolbar>

        <BentoCard className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="bg-card-cream/80 text-left text-ink-muted">
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Company</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 text-right font-medium">Invoiced</th>
                  <th className="px-6 py-4 text-right font-medium">Docs</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_CLIENTS.map((client, i) => (
                  <tr
                    key={client.id}
                    className="ui-table-row"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/dashboard/clients/${client.id}`}
                        className="flex items-center gap-3"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                          {client.avatarInitials}
                        </span>
                        <span className="font-semibold text-ink hover:underline">
                          {client.name}
                        </span>
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-ink-muted">{client.company}</td>
                    <td className="px-6 py-4 text-ink-muted">{client.email}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/8 px-3 py-1 text-xs font-medium capitalize text-ink-muted">
                        <span className="size-1.5 rounded-full bg-ink/40" />
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-ink">
                      {formatCurrency(client.totalInvoiced)}
                    </td>
                    <td className="px-6 py-4 text-right text-ink-muted">
                      {client.activeDocs}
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
