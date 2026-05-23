import { BentoCard } from '@/components/bento-card';
import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { MOCK_USER } from '@/lib/mock-data';

const inputClass =
  'mt-2 flex h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm';

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader
        title="Settings"
        description="Profile and business details shown on your documents."
      />
      <DashboardPage className="max-w-2xl">
        <div className="space-y-6">
          <BentoCard>
            <h2 className="text-lg font-semibold">Profile</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Shown on documents and review pages
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Display name</label>
                <input
                  defaultValue={MOCK_USER.name}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  defaultValue={MOCK_USER.email}
                  type="email"
                  className={inputClass}
                />
              </div>
            </div>
          </BentoCard>

          <BentoCard>
            <h2 className="text-lg font-semibold">Business</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              From / To blocks on every document
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <label className="text-sm font-medium">Business name</label>
                <input
                  defaultValue={MOCK_USER.businessName}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Public slug</label>
                <input
                  defaultValue="rivera-studio"
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div>
                <label className="text-sm font-medium">
                  Default payment terms (invoices)
                </label>
                <select defaultValue="Net 30" className={inputClass}>
                  <option>Due on receipt</option>
                  <option>Net 15</option>
                  <option>Net 30</option>
                </select>
              </div>
            </div>
          </BentoCard>

          <p className="text-center text-xs text-muted-foreground">
            Saved to API when auth and users module ship.
          </p>
        </div>
      </DashboardPage>
    </>
  );
}
