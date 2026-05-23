import { cn } from '@/lib/utils';

export function BentoCard({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border/80 bg-card p-6 shadow-sm',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BentoCardHighlight({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-primary p-6 text-primary-foreground shadow-[0_8px_24px_rgba(209,201,21,0.28)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
