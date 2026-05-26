'use client';

import Link from 'next/link';

import { ThemeToggle } from '@/components/theme-toggle';

export function LandingHeaderActions() {
  return (
    <div className="flex items-center gap-3">
      <ThemeToggle />
      <Link href="/sign-in" className="ui-pill text-ink-muted hover:text-ink">
        Sign in
      </Link>
      <Link href="/sign-up" className="ui-btn-brand">
        Get started
      </Link>
    </div>
  );
}
