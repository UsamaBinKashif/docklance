import type { DocStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

const DONE: DocStatus[] = ['paid', 'signed', 'accepted'];

const STATUS_LABELS: Record<DocStatus, string> = {
  draft: 'Draft',
  sent: 'Sent',
  open: 'Open',
  paid: 'Paid',
  past_due: 'Past due',
  signed: 'Signed',
  accepted: 'Accepted',
  expired: 'Expired',
  rejected: 'Rejected',
};

export function StatusBadge({
  status,
  className,
}: {
  status: DocStatus;
  className?: string;
}) {
  const isDone = DONE.includes(status);
  const isActive = status === 'open' || status === 'sent';

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-medium',
        isDone && 'bg-[#ffd24d] text-[#3a2d09]',
        isActive && !isDone && 'bg-[#ffd24d]/45 text-[#3a2d09]',
        !isDone && !isActive && 'badge-muted',
        status === 'expired' && 'line-through opacity-70',
        className,
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
