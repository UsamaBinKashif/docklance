import { DashboardTopNav } from '@/components/dashboard-top-nav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-canvas p-3 sm:p-5 md:p-6">
      <div className="docklance-shell mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1680px] flex-col overflow-hidden rounded-[2.5rem] sm:min-h-[calc(100vh-2.5rem)] md:min-h-[calc(100vh-3rem)]">
        <DashboardTopNav />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
