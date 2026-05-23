/** Consistent dashboard content spacing (bento reference layouts) */
export function DashboardPage({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex-1 overflow-y-auto px-6 py-8 md:px-8 md:py-10 ${className}`}
    >
      {children}
    </div>
  );
}
