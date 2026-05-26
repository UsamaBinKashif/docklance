import Link from 'next/link';

import { LandingHeaderActions } from '@/components/landing-header-actions';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-canvas p-4 sm:p-6 md:p-8">
      <div className="docklance-shell mx-auto max-w-6xl overflow-hidden rounded-[2.5rem]">
        <header className="flex flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-10">
          <Link
            href="/"
            className="ui-pill w-fit border border-border/80 bg-card-solid/90 px-6 text-base font-semibold text-ink shadow-sm"
          >
            Docklance
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-ink-muted md:flex">
            <a href="#features" className="transition hover:text-ink">
              Features
            </a>
            <a href="#documents" className="transition hover:text-ink">
              Documents
            </a>
          </nav>
          <LandingHeaderActions />
        </header>

        <main className="px-6 pb-16 md:px-10 md:pb-20">
          <section className="mx-auto max-w-3xl py-12 text-center md:py-20">
            <div
              className="mx-auto mb-8 flex size-16 items-center justify-center rounded-2xl text-2xl font-bold"
              style={{
                backgroundColor: 'var(--brand)',
                color: 'var(--brand-foreground)',
                boxShadow: 'var(--shadow-brand)',
              }}
            >
              D
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-[3.25rem] md:leading-[1.1]">
              Invoices, clients, and reviews in one place
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
              The freelancer operating system — polished documents, client
              boards, and workflows that feel as good as they look.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/sign-up" className="ui-btn-brand px-8">
                Get started free
              </Link>
              <Link
                href="/sign-in"
                className="ui-pill border border-border/80 bg-card-solid/90 font-semibold text-ink shadow-sm"
              >
                Sign in
              </Link>
            </div>
          </section>

          <section
            id="features"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                title: 'Client hub',
                body: 'Kanban by doc type — invoices, estimates, proposals, and more.',
              },
              {
                title: 'Smart templates',
                body: 'Each document type has its own fields and live preview.',
              },
              {
                title: 'PDF & email',
                body: 'Send polished work to clients when the API is live.',
              },
              {
                title: 'Review embeds',
                body: 'Collect testimonials and show approved reviews on your site.',
              },
            ].map((card) => (
              <div key={card.title} className="ui-card p-6">
                <h3 className="font-semibold text-ink">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {card.body}
                </p>
              </div>
            ))}
          </section>

          <section id="documents" className="mt-16 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              Every doc freelancers need
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                'Invoices',
                'Estimates',
                'Proposals',
                'Agreements',
                'Onboarding',
              ].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-border/80 bg-card-solid/90 px-5 py-2.5 text-sm font-medium text-ink shadow-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-border/60 px-6 py-8 text-center text-sm text-ink-muted md:px-10">
          © {new Date().getFullYear()} Docklance
        </footer>
      </div>
    </div>
  );
}
