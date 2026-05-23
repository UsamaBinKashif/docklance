export { cn } from '@repo/ui/lib/utils';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateRange(issued: string, due?: string): string {
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  if (!due) return fmt(issued);
  return `${fmt(issued)} – ${fmt(due)}`;
}

export function lineItemsTotal(
  items: { quantity: number; unitPrice: number }[],
): number {
  return items.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0);
}
