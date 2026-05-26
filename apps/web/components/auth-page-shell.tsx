'use client';

import { ThemeToggle } from '@/components/theme-toggle';

export function AuthPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full">
      <div className="absolute right-0 top-0 z-10">
        <ThemeToggle />
      </div>
      {children}
    </div>
  );
}
