import Link from 'next/link';

import { Button } from '@repo/ui/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-8 md:py-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
            D
          </span>
          <span className="text-lg font-bold tracking-tight">Docklance</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">
            Features
          </a>
          <a href="#documents" className="hover:text-foreground">
            Documents
          </a>
          <a href="#reviews" className="hover:text-foreground">
            Reviews
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            render={<Link href="/sign-in" />}
            nativeButton={false}
          >
            Sign in
          </Button>
          <Button render={<Link href="/sign-up" />} nativeButton={false}>
            Sign up
          </Button>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E8E6DF 1px, transparent 1px), linear-gradient(to bottom, #E8E6DF 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <section className="relative mx-auto max-w-4xl px-6 pb-28 pt-20 text-center md:px-8">
          <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-2xl bg-primary shadow-[0_8px_24px_rgba(209,201,21,0.35)]">
            <span className="text-3xl font-bold text-primary-foreground">D</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Invoices, clients, and reviews in one place
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            The freelancer operating system — create invoices, estimates,
            proposals, and onboarding docs from templates, then send and get
            paid faster.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              render={<Link href="/sign-up" />}
              nativeButton={false}
            >
              Get started free
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/sign-in" />}
              nativeButton={false}
            >
              Sign in
            </Button>
          </div>
        </section>

        <section
          id="features"
          className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              title: 'Client hub',
              body: 'Kanban view of every doc type per client — invoices, estimates, proposals, and more.',
            },
            {
              title: 'Document templates',
              body: 'Pre-built structures for each doc type. Fill in your details and preview live.',
            },
            {
              title: 'PDF & email',
              body: 'Export polished PDFs and send to clients (queue-backed when API is live).',
            },
            {
              title: 'Review embeds',
              body: 'Collect testimonials and show only approved reviews on your site.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <h3 className="font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{card.body}</p>
            </div>
          ))}
        </section>

        <section
          id="documents"
          className="mx-auto max-w-6xl px-6 pb-20"
        >
          <h2 className="text-center text-2xl font-bold tracking-tight">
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
                className="rounded-full border border-border bg-primary/10 px-4 py-2 text-sm font-medium"
              >
                {label}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Docklance — freelancer OS
      </footer>
    </div>
  );
}
