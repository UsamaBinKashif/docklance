import Link from 'next/link';

import { AuthForm } from '@/components/auth-form';
import { AuthPageShell } from '@/components/auth-page-shell';

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4 sm:p-6">
      <AuthPageShell>
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink"
        >
          ← Back to home
        </Link>
        <AuthForm mode="sign-up" />
      </div>
      </AuthPageShell>
    </div>
  );
}
