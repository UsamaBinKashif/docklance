'use client';

import { useTheme } from '@/components/theme-provider';
import { cn } from '@/lib/utils';

export function SettingsAppearance() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="mt-6 flex gap-2">
      {(['light', 'dark'] as const).map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => setTheme(mode)}
          className={cn(
            'ui-pill capitalize',
            theme === mode
              ? 'bg-[#ffd24d] font-semibold text-[#3a2d09] shadow-[0_8px_28px_rgba(255,210,77,0.35)]'
              : 'border border-border/80 bg-card-cream/80 text-ink-muted',
          )}
        >
          {mode}
        </button>
      ))}
    </div>
  );
}
