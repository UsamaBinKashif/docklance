import Link from 'next/link';

import { Button } from '@repo/ui/components/ui/button';
import { MOCK_USER } from '@/lib/mock-data';

export function DashboardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="shrink-0 border-b border-border/60 bg-card/50 px-6 py-6 backdrop-blur-sm md:px-8 md:py-7">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">
            Hello, {MOCK_USER.name.split(' ')[0]}!
          </p>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            {title}
          </h1>
          {description ? (
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:min-w-[240px]">
            <input
              type="search"
              placeholder="Quick search…"
              className="h-11 w-full rounded-full border border-border bg-background pl-4 pr-12 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            <span className="pointer-events-none absolute right-1.5 top-1.5 flex size-8 items-center justify-center rounded-full bg-foreground text-background">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
          </div>
          {action}
        </div>
      </div>
    </header>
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
      className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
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
    <Button
      size="lg"
      className="rounded-full px-5 shadow-sm"
      render={<Link href={href} />}
      nativeButton={false}
    >
      {children}
    </Button>
  );
}
