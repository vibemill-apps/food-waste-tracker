'use client';

import { weeklyPattern } from '@/lib/data';

export default function InlineTimeline() {
  const maxWaste = Math.max(...weeklyPattern.map(d => d.wasteLbs));

  return (
    <div className="mt-10 pt-6 border-t border-stone-200">
      <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-stone-500 mb-4">
        Weekly waste pattern (lbs)
      </h3>
      <div className="flex items-end gap-2 h-32">
        {weeklyPattern.map((day) => {
          const heightPct = (day.wasteLbs / maxWaste) * 100;
          return (
            <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-mono text-stone-500">{day.wasteLbs.toFixed(1)}</span>
              <div
                className="w-full bg-amber-700/60 rounded-t-sm transition-all duration-500"
                style={{ height: `${heightPct}%`, minHeight: '4px' }}
              />
              <span className="text-xs font-sans text-stone-500 mt-1">{day.day}</span>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-stone-400 mt-3 italic">
        Sunday peaks correlate with weekend meal prep discards
      </p>
    </div>
  );
}
