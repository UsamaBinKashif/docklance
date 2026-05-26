import type { DocumentRecord, PartyInfo } from './types';

/** Read/write typed content keys on any document. */
export function getContentValue(
  doc: DocumentRecord,
  key: string,
): string | number | string[] | undefined {
  const record = doc.content as unknown as Record<string, unknown>;
  const val = record[key];
  if (Array.isArray(val)) return val as string[];
  if (typeof val === 'number') return val;
  if (val == null) return undefined;
  return String(val);
}

export function setContentValue(
  doc: DocumentRecord,
  key: string,
  value: string | number | string[],
): DocumentRecord {
  return {
    ...doc,
    content: { ...doc.content, [key]: value } as DocumentRecord['content'],
    updatedAt: new Date().toISOString().slice(0, 10),
  } as DocumentRecord;
}

export function documentNumber(doc: DocumentRecord): string {
  return doc.metadata.documentNumber;
}

export function setDocumentNumber(
  doc: DocumentRecord,
  number: string,
): DocumentRecord {
  const next = {
    ...doc,
    metadata: { ...doc.metadata, documentNumber: number },
    updatedAt: new Date().toISOString().slice(0, 10),
  } as DocumentRecord;
  if (next.type === 'invoice') {
    return {
      ...next,
      content: { ...next.content, invoiceNumber: number },
    };
  }
  if (next.type === 'estimate') {
    return {
      ...next,
      content: { ...next.content, estimateNumber: number },
    };
  }
  return next;
}

export function clientId(doc: DocumentRecord): string {
  return doc.recipientId;
}

export function issueDate(doc: DocumentRecord): string {
  return doc.metadata.issueDate;
}

export function dueDate(doc: DocumentRecord): string | undefined {
  return doc.metadata.dueDate;
}

export function documentAmount(doc: DocumentRecord): number {
  return doc.metadata.totalAmount;
}

export function partyFromSnapshot(party: PartyInfo): string {
  const lines = [
    party.name,
    party.company,
    party.email,
    party.phone,
    party.address,
  ].filter(Boolean);
  return lines.join('\n');
}
