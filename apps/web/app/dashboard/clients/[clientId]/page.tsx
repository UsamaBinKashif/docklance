import { notFound } from 'next/navigation';

import { ClientKanban } from '@/components/client-kanban';
import {
  BackLink,
  DashboardHeader,
  PrimaryLinkButton,
} from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { getClientById, getDocumentsForClient } from '@/lib/mock-data';

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = await params;
  const client = getClientById(clientId);

  if (!client) {
    notFound();
  }

  const documents = getDocumentsForClient(clientId);

  return (
    <>
      <DashboardHeader
        title={client.name}
        description={`${client.company} · ${client.email}`}
        action={
          <PrimaryLinkButton
            href={`/dashboard/docs/new/invoice?clientId=${client.id}`}
          >
            Create doc
          </PrimaryLinkButton>
        }
      />
      <DashboardPage>
        <BackLink href="/dashboard/clients">All clients</BackLink>
        <ClientKanban client={client} documents={documents} />
      </DashboardPage>
    </>
  );
}
