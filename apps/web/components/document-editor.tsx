'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

import { Button } from '@repo/ui/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@repo/ui/components/ui/card';

import { DocumentPreview } from '@/components/document-preview';
import { StatusBadge } from '@/components/status-badge';
import {
  DOCUMENT_TYPE_META,
  getFormFieldsForType,
  type FormFieldConfig,
} from '@/lib/document-config';
import {
  computeDocumentAmount,
  getLineItemsFromDoc,
  setLineItemsOnDoc,
} from '@/lib/document-fields';
import { DocumentType } from '@repo/shared';

import { MOCK_CLIENTS } from '@/lib/mock-data';
import type { DocumentRecord, LineItem } from '@/lib/types';
import { cn } from '@/lib/utils';

function groupBySection(fields: FormFieldConfig[]) {
  return fields.reduce<Record<string, FormFieldConfig[]>>((acc, field) => {
    const bucket = acc[field.section] ?? [];
    bucket.push(field);
    acc[field.section] = bucket;
    return acc;
  }, {});
}

function getFieldValue(doc: DocumentRecord, key: string): string | number {
  const fields = doc.fields as unknown as Record<string, unknown>;
  const val = fields[key];
  if (typeof val === 'number') return val;
  return String(val ?? '');
}

function setFieldValue(
  doc: DocumentRecord,
  key: string,
  value: string | number,
): DocumentRecord {
  const next = {
    ...doc,
    fields: { ...doc.fields, [key]: value } as DocumentRecord['fields'],
    updatedAt: new Date().toISOString().slice(0, 10),
  } as DocumentRecord;
  return { ...next, amount: computeDocumentAmount(next) };
}

const inputClass =
  'mt-2 flex h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring/40';
const textareaClass =
  'mt-2 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring/40';

export function DocumentEditor({
  initialDocument,
}: {
  initialDocument: DocumentRecord;
}) {
  const [doc, setDoc] = useState(initialDocument);
  const [clientId, setClientId] = useState(doc.clientId);

  const client = MOCK_CLIENTS.find((c) => c.id === clientId) ?? MOCK_CLIENTS[0];
  if (!client) {
    throw new Error('No mock clients configured');
  }
  const meta = DOCUMENT_TYPE_META[doc.type];
  const formFields = getFormFieldsForType(doc.type);
  const sections = useMemo(() => groupBySection(formFields), [doc.type]);
  const lineItems = getLineItemsFromDoc(doc);

  const updateLineItem = (id: string, patch: Partial<LineItem>) => {
    if (!lineItems) return;
    const next = lineItems.map((li) =>
      li.id === id ? { ...li, ...patch } : li,
    );
    setDoc(setLineItemsOnDoc(doc, next));
  };

  const addLineItem = () => {
    if (!lineItems) return;
    setDoc(
      setLineItemsOnDoc(doc, [
        ...lineItems,
        {
          id: `li-${Date.now()}`,
          description: '',
          quantity: 1,
          unitPrice: 0,
        },
      ]),
    );
  };

  const previewDoc: DocumentRecord = {
    ...doc,
    clientId,
    amount: computeDocumentAmount(doc),
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <div className="flex-1 overflow-y-auto border-r border-border/80 bg-muted/15 px-6 py-8 md:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={doc.status} />
            <select
              value={doc.status}
              onChange={(e) =>
                setDoc((prev) => ({
                  ...prev,
                  status: e.target.value as DocumentRecord['status'],
                }))
              }
              className={cn(inputClass, 'mt-0 h-9 w-auto')}
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="open">Open</option>
              <option value="paid">Paid</option>
              <option value="past_due">Past due</option>
              <option value="signed">Signed</option>
              <option value="accepted">Accepted</option>
            </select>
          </div>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle>Client</CardTitle>
            </CardHeader>
            <CardContent>
              <label className="text-sm font-medium">Bill to</label>
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                className={inputClass}
              >
                {MOCK_CLIENTS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} — {c.company}
                  </option>
                ))}
              </select>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle>{meta.label} metadata</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">Title</label>
                <input
                  value={doc.title}
                  onChange={(e) =>
                    setDoc((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Number</label>
                <input
                  value={doc.number}
                  onChange={(e) =>
                    setDoc((prev) => ({ ...prev, number: e.target.value }))
                  }
                  className={cn(inputClass, 'font-mono')}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Issued</label>
                <input
                  type="date"
                  value={doc.issuedAt}
                  onChange={(e) =>
                    setDoc((prev) => ({ ...prev, issuedAt: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">
                  {doc.type === DocumentType.ESTIMATE ||
                  doc.type === DocumentType.PROPOSAL
                    ? 'Valid until'
                    : 'Due date'}
                </label>
                <input
                  type="date"
                  value={doc.dueAt ?? ''}
                  onChange={(e) =>
                    setDoc((prev) => ({ ...prev, dueAt: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>
            </CardContent>
          </Card>

          {Object.entries(sections).map(([section, sectionFields]) => (
            <Card key={section} className="rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle>{section}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {sectionFields.map((field) => {
                  if (field.kind === 'line-items' && lineItems) {
                    return (
                      <div key={field.key} className="space-y-3">
                        <p className="text-sm font-medium">{field.label}</p>
                        {lineItems.map((li) => (
                          <div
                            key={li.id}
                            className="grid gap-3 rounded-xl border border-border/80 bg-muted/20 p-4 sm:grid-cols-[1fr_80px_100px]"
                          >
                            <input
                              placeholder="Description"
                              value={li.description}
                              onChange={(e) =>
                                updateLineItem(li.id, {
                                  description: e.target.value,
                                })
                              }
                              className={cn(inputClass, 'mt-0')}
                            />
                            <input
                              type="number"
                              min={0}
                              placeholder="Qty"
                              value={li.quantity}
                              onChange={(e) =>
                                updateLineItem(li.id, {
                                  quantity: Number(e.target.value),
                                })
                              }
                              className={cn(inputClass, 'mt-0')}
                            />
                            <input
                              type="number"
                              min={0}
                              placeholder="Price"
                              value={li.unitPrice}
                              onChange={(e) =>
                                updateLineItem(li.id, {
                                  unitPrice: Number(e.target.value),
                                })
                              }
                              className={cn(inputClass, 'mt-0')}
                            />
                          </div>
                        ))}
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={addLineItem}
                        >
                          + Add line
                        </Button>
                      </div>
                    );
                  }

                  if (field.kind === 'select' && field.options) {
                    return (
                      <div key={field.key}>
                        <label className="text-sm font-medium">
                          {field.label}
                        </label>
                        <select
                          value={String(getFieldValue(doc, field.key))}
                          onChange={(e) =>
                            setDoc(setFieldValue(doc, field.key, e.target.value))
                          }
                          className={inputClass}
                        >
                          {field.options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  if (field.kind === 'textarea') {
                    return (
                      <div key={field.key}>
                        <label className="text-sm font-medium">
                          {field.label}
                        </label>
                        <textarea
                          value={String(getFieldValue(doc, field.key))}
                          onChange={(e) =>
                            setDoc(setFieldValue(doc, field.key, e.target.value))
                          }
                          placeholder={field.placeholder}
                          rows={4}
                          className={textareaClass}
                        />
                      </div>
                    );
                  }

                  if (field.kind === 'number') {
                    return (
                      <div key={field.key}>
                        <label className="text-sm font-medium">
                          {field.label}
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={Number(getFieldValue(doc, field.key))}
                          onChange={(e) =>
                            setDoc(
                              setFieldValue(
                                doc,
                                field.key,
                                Number(e.target.value),
                              ),
                            )
                          }
                          className={inputClass}
                        />
                      </div>
                    );
                  }

                  if (field.kind === 'date') {
                    return (
                      <div key={field.key}>
                        <label className="text-sm font-medium">
                          {field.label}
                        </label>
                        <input
                          type="date"
                          value={String(getFieldValue(doc, field.key))}
                          onChange={(e) =>
                            setDoc(setFieldValue(doc, field.key, e.target.value))
                          }
                          className={inputClass}
                        />
                      </div>
                    );
                  }

                  return (
                    <div key={field.key}>
                      <label className="text-sm font-medium">
                        {field.label}
                      </label>
                      <input
                        value={String(getFieldValue(doc, field.key))}
                        onChange={(e) =>
                          setDoc(setFieldValue(doc, field.key, e.target.value))
                        }
                        placeholder={field.placeholder}
                        className={inputClass}
                      />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}

          <div className="flex flex-wrap gap-3 pb-4">
            <Button type="button">Save {meta.label.toLowerCase()}</Button>
            <Button type="button" variant="outline">
              Download PDF
            </Button>
            <Button type="button" variant="outline">
              Email to client
            </Button>
            <Button
              type="button"
              variant="ghost"
              render={<Link href={`/dashboard/clients/${clientId}`} />}
              nativeButton={false}
            >
              Back to client
            </Button>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col bg-[#F4F3EF]/90 px-6 py-8 dark:bg-muted/20 md:px-8 lg:w-[min(520px,44%)] lg:shrink-0">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold">Live preview</p>
          <span className="text-xs text-muted-foreground">
            Docklance · {meta.label} template
          </span>
        </div>
        <div className="flex-1 overflow-y-auto pb-6">
          <DocumentPreview document={previewDoc} client={client} />
        </div>
      </div>
    </div>
  );
}
