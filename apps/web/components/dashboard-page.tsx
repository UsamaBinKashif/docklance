export function DashboardPage({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex-1 overflow-y-auto px-6 pb-8 md:px-10 md:pb-10 ${className}`}
    >
      {children}
    </div>
  );
}
