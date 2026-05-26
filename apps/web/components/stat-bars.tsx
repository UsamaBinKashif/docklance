const STATS = [
  { label: 'Invoiced', value: 72 },
  { label: 'Paid', value: 51 },
  { label: 'Drafts', value: 18 },
  { label: 'Overdue', value: 9 },
];

export function StatBars() {
  return (
    <div className="flex flex-wrap items-end gap-6 md:gap-10">
      {STATS.map((stat) => (
        <div key={stat.label} className="min-w-[100px] flex-1">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <span className="text-sm font-medium text-ink-muted">
              {stat.label}
            </span>
            <span className="text-sm font-semibold text-ink">{stat.value}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-card-solid/80">
            <div
              className="h-full rounded-full bg-[#ffd24d] shadow-[0_0_14px_rgba(255,210,77,0.45)]"
              style={{ width: `${stat.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
