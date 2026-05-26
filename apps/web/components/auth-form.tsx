'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter();
  const isSignUp = mode === 'sign-up';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="ui-card p-8 md:p-10">
      <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        {isSignUp ? 'Create your account' : 'Welcome back'}
      </h1>
      <p className="mt-2 text-sm text-ink-muted">
        {isSignUp
          ? 'Start managing clients and documents in minutes.'
          : 'Sign in to your Docklance dashboard.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {isSignUp ? (
          <div>
            <label className="text-sm font-medium text-ink" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Alex Rivera"
              className="ui-input-box mt-2"
            />
          </div>
        ) : null}
        <div>
          <label className="text-sm font-medium text-ink" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@studio.dev"
            className="ui-input-box mt-2"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            placeholder="••••••••"
            className="ui-input-box mt-2"
          />
        </div>
        <button type="submit" className="ui-btn-brand w-full">
          {isSignUp ? 'Create account' : 'Sign in'}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-muted">
        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
        <Link
          href={isSignUp ? '/sign-in' : '/sign-up'}
          className="font-semibold text-ink underline-offset-4 hover:underline"
        >
          {isSignUp ? 'Sign in' : 'Sign up'}
        </Link>
      </p>
      <p className="mt-3 text-center text-xs text-ink-muted">
        Mock auth — API coming soon.
      </p>
    </div>
  );
}
