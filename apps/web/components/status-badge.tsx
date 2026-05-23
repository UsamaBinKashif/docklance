import type { DocStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

const STATUS_STYLES: Record<
  DocStatus,
  { label: string; className: string }
> = {
  draft: {
    label: 'Draft',
    className: 'bg-muted text-muted-foreground',
  },
  sent: {
    label: 'Sent',
    className: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
  },
  open: {
    label: 'Open',
    className: 'bg-blue-500/15 text-blue-700 dark:text-blue-300',
  },
  paid: {
    label: 'Paid',
    className: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  past_due: {
    label: 'Past due',
    className: 'bg-destructive/15 text-destructive',
  },
  signed: {
    label: 'Signed',
    className: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  accepted: {
    label: 'Accepted',
    className: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  expired: {
    label: 'Expired',
    className: 'bg-muted text-muted-foreground line-through',
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: DocStatus;
  className?: string;
}) {
  const config = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}
