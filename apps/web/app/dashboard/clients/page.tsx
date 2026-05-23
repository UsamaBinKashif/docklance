import Link from 'next/link';

import { BentoCard } from '@/components/bento-card';
import {
  DashboardHeader,
  PrimaryLinkButton,
} from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { MOCK_CLIENTS } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function ClientsPage() {
  return (
    <>
      <DashboardHeader
        title="Clients"
        description="Open a client to see their document board by type."
        action={<PrimaryLinkButton href="/dashboard/docs">Create doc</PrimaryLinkButton>}
      />
      <DashboardPage>
        <BentoCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-muted-foreground">
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Company</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 text-right font-medium">
                    Invoiced
                  </th>
                  <th className="px-6 py-4 text-right font-medium">Docs</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_CLIENTS.map((client) => (
                  <tr
                    key={client.id}
                    className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/25"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/dashboard/clients/${client.id}`}
                        className="flex items-center gap-3"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold">
                          {client.avatarInitials}
                        </span>
                        <span className="font-semibold hover:underline">
                          {client.name}
                        </span>
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {client.company}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {client.email}
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize">
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold">
                      {formatCurrency(client.totalInvoiced)}
                    </td>
                    <td className="px-6 py-4 text-right text-muted-foreground">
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
