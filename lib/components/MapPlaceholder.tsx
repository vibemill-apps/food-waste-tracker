'use client';

import { compostLocations } from '@/lib/data';
import { useState } from 'react';

export default function MapPlaceholder() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="mt-8 pt-6 border-t border-stone-200">
      <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-stone-500 mb-3">
        Compost drop-off locations within 2 miles
      </h3>
      <div className="bg-stone-100 rounded-lg p-4 border border-stone-200">
        {/* Stylized map representation */}
        <div className="relative w-full aspect-[4/3] bg-stone-200 rounded-md overflow-hidden mb-3">
          {/* Grid lines */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="border border-stone-300/40" />
            ))}
          </div>
          {/* Dots for locations */}
          {compostLocations.map((loc, idx) => {
            const positions = [
              { top: '25%', left: '30%' },
              { top: '55%', left: '65%' },
              { top: '70%', left: '20%' },
              { top: '40%', left: '80%' },
            ];
            const pos = positions[idx];
            const isSelected = selectedId === loc.id;
            return (
              <button
                key={loc.id}
                className={`absolute w-4 h-4 rounded-full border-2 transition-all duration-200 cursor-pointer hover:scale-125 ${
                  isSelected
                    ? 'bg-amber-500 border-amber-700 scale-125 z-10'
                    : 'bg-amber-400/80 border-amber-600'
                }`}
                style={{ top: pos.top, left: pos.left }}
                onClick={() => setSelectedId(isSelected ? null : loc.id)}
                title={loc.name}
                aria-label={loc.name}
              />
            );
          })}
          {/* Center pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-blue-600 rounded-full border-2 border-white shadow-md flex items-center justify-center">
              <span className="text-white text-xs font-bold">Y</span>
            </div>
          </div>
        </div>
        {/* Location list */}
        <div className="space-y-2">
          {compostLocations.map((loc) => (
            <div
              key={loc.id}
              className={`text-sm p-2 rounded cursor-pointer transition-colors ${
                selectedId === loc.id ? 'bg-amber-50 border border-amber-200' : 'hover:bg-stone-50'
              }`}
              onClick={() => setSelectedId(selectedId === loc.id ? null : loc.id)}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-stone-700">{loc.name}</span>
                <span className="text-xs text-stone-400 font-mono">{loc.distanceMi.toFixed(1)} mi</span>
              </div>
              <div className="text-xs text-stone-500 mt-0.5">{loc.address}</div>
              <div className="text-xs text-stone-400 mt-0.5">
                Accepts: {loc.accepts.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-stone-400 mt-2 italic">
        Click a marker or location for details. Blue pin = your location.
      </p>
    </div>
  );
}
