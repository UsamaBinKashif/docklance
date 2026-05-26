import { BentoCard } from '@/components/bento-card';
import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardPage } from '@/components/dashboard-page';
import { SettingsAppearance } from '@/components/settings-appearance';
import { MOCK_USER } from '@/lib/mock-data';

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
            <h2 className="text-lg font-semibold text-ink">Appearance</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Light or dark interface — saved on this device
            </p>
            <SettingsAppearance />
          </BentoCard>

          <BentoCard>
            <h2 className="text-lg font-semibold text-ink">Profile</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Shown on documents and review pages
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-ink">Display name</label>
                <input
                  defaultValue={MOCK_USER.name}
                  className="ui-input-box mt-2"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-ink">Email</label>
                <input
                  defaultValue={MOCK_USER.email}
                  type="email"
                  className="ui-input-box mt-2"
                />
              </div>
            </div>
          </BentoCard>

          <BentoCard>
            <h2 className="text-lg font-semibold text-ink">Businesses</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Manage Fluid, Zysotec, Rivera Studio, and more — each document uses
              one business for logo and sender details.
            </p>
            <a
              href="/dashboard/businesses"
              className="mt-4 inline-flex text-sm font-semibold text-ink hover:underline"
            >
              Open businesses →
            </a>
          </BentoCard>

          <p className="text-center text-xs text-ink-muted">
            Saved to API when auth ships.
          </p>
        </div>
      </DashboardPage>
    </>
  );
}
