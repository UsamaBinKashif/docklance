export const DocumentType = {
  INVOICE: 'invoice',
  ESTIMATE: 'estimate',
  PROPOSAL: 'proposal',
  AGREEMENT: 'agreement',
  ONBOARDING: 'onboarding',
} as const;

export type DocumentType = (typeof DocumentType)[keyof typeof DocumentType];
