import Link from 'next/link';

import { StatBars } from '@/components/stat-bars';
import { MOCK_USER } from '@/lib/mock-data';

export function DashboardHeader({
  title,
  description,
  action,
  showStats = false,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  showStats?: boolean;
}) {
  return (
    <header className="shrink-0 px-6 pb-4 md:px-10 md:pb-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-ink-muted">
            Welcome in, {MOCK_USER.name.split(' ')[0]}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted md:text-[0.9375rem]">
              {description}
            </p>
          ) : null}
          {showStats ? <StatBars /> : null}
        </div>
        {action ? (
          <div className="flex shrink-0 items-start gap-3">{action}</div>
        ) : null}
      </div>
    </header>
  );
}

export function PageToolbar({
  children,
  searchPlaceholder = 'Search…',
}: {
  children?: React.ReactNode;
  searchPlaceholder?: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="search"
        placeholder={searchPlaceholder}
        className="ui-input max-w-md flex-1"
      />
      {children ? (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      ) : null}
    </div>
  );
}

export function BackLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
    >
      <span aria-hidden className="text-lg leading-none">
        ←
      </span>
      {children}
    </Link>
  );
}

export function PrimaryLinkButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex h-11 items-center justify-center rounded-full bg-[#ffd24d] px-6 text-sm font-semibold text-[#3a2d09] shadow-[0_8px_28px_rgba(255,210,77,0.35)] transition-[filter] hover:brightness-105"
    >
      {children}
    </Link>
  );
}

export function SecondaryLinkButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="ui-pill border border-border/80 bg-card-solid/90 font-semibold text-ink shadow-sm"
    >
      {children}
    </Link>
  );
}
