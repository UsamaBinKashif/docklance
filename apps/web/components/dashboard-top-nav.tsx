'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ThemeToggle } from '@/components/theme-toggle';
import { MOCK_USER } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', match: (p: string) => p === '/dashboard' },
  {
    href: '/dashboard/projects',
    label: 'Projects',
    match: (p: string) => p.startsWith('/dashboard/projects'),
  },
  {
    href: '/dashboard/clients',
    label: 'Clients',
    match: (p: string) => p.startsWith('/dashboard/clients'),
  },
  {
    href: '/dashboard/docs',
    label: 'Docs',
    match: (p: string) => p.startsWith('/dashboard/docs'),
  },
  {
    href: '/dashboard/businesses',
    label: 'Businesses',
    match: (p: string) => p.startsWith('/dashboard/businesses'),
  },
  {
    href: '/dashboard/settings',
    label: 'Settings',
    match: (p: string) => p.startsWith('/dashboard/settings'),
  },
] as const;

export function DashboardTopNav() {
  const pathname = usePathname();

  return (
    <header className="shrink-0 px-6 pt-6 pb-2 md:px-10 md:pt-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <Link
          href="/dashboard"
          className="ui-pill w-fit border border-border/80 bg-card-solid/80 px-6 font-semibold text-ink shadow-sm"
        >
          Docklance
        </Link>

        <nav
          className="flex flex-wrap items-center gap-1 rounded-full border border-border/60 bg-card-solid/50 p-1.5 shadow-sm backdrop-blur-sm"
          aria-label="Main"
        >
          {NAV.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-4 py-2 text-[0.8125rem]',
                  active
                    ? 'inline-flex items-center justify-center rounded-full bg-[#ffd24d] font-semibold text-[#3a2d09] shadow-[0_8px_28px_rgba(255,210,77,0.35)]'
                    : 'ui-pill-nav',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/settings"
            className="ui-pill hidden border border-border/80 bg-card-solid/80 text-ink-muted shadow-sm sm:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="mr-2 size-4"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            Setting
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full border border-border/80 bg-card-solid/80 text-ink-muted shadow-sm"
            aria-label="Notifications"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <div
            className="flex size-11 items-center justify-center rounded-full bg-ink text-xs font-bold text-[var(--on-ink)] shadow-md"
            title={MOCK_USER.email}
          >
            AR
          </div>
        </div>
      </div>
    </header>
  );
}
