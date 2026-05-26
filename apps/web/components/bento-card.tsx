import { cn } from '@/lib/utils';

export function BentoCard({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div className={cn('ui-card p-6 md:p-7', className)} {...props}>
      {children}
    </div>
  );
}

/** Hero metric — always Bird Flower yellow */
export function BentoCardHighlight({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)] border border-[#ffd24d]/50 p-6 md:p-7 text-[#3a2d09] shadow-[0_8px_28px_rgba(255,210,77,0.35)]',
        className,
      )}
      style={{ backgroundColor: '#ffd24d' }}
      {...props}
    >
      {children}
    </div>
  );
}

export function BentoCardAccent({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--brand)_40%,transparent)] p-6 md:p-7',
        className,
      )}
      style={{
        backgroundColor: 'var(--brand-soft)',
        boxShadow: 'var(--shadow-card)',
      }}
      {...props}
    >
      {children}
    </div>
  );
}
