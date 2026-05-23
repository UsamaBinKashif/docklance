import { AppSidebar } from '@/components/app-sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F3EF] dark:bg-background">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden pr-4 pt-4 pb-4 md:pr-6 md:pt-5 md:pb-5">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-border/50 bg-background shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
