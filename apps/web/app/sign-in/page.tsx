import Link from 'next/link';

import { AuthForm } from '@/components/auth-form';

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FCFDE9]/50 px-4">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to home
      </Link>
      <AuthForm mode="sign-in" />
    </div>
  );
}
