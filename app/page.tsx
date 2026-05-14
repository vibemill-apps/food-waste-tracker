'use client';

import { useState, useCallback } from 'react';
import { narrativeData, userStats, methodologyNote } from '@/lib/data';
import CitationModal from '@/lib/components/CitationModal';
import InlineTimeline from '@/lib/components/InlineTimeline';
import MapPlaceholder from '@/lib/components/MapPlaceholder';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [savedForLater, setSavedForLater] = useState(false);

  const handleCiteClick = useCallback(() => {
    setModalOpen(true);
  }, []);

  const handleMethodologyClick = useCallback(() => {
    setMethodologyOpen(true);
  }, []);

  return (
    <main className="min-h-screen bg-stone-49">
      <article className="max-w-[640px] mx-auto px-4 py-12 md:py-20">
        {/* Magazine-style hero */}
        <header className="mb-12">
          <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-amber-700 mb-4">
            Food Waste Tracker · Pilot Report
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-stone-900 leading-tight mb-4">
            {narrativeData.headline}
          </h1>
          <p className="text-lg md:text-xl font-serif text-stone-600 italic leading-relaxed mb-6">
            {narrativeData.subtitle}
          </p>

          {/* Hero counter */}
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-7xl md:text-8xl font-serif font-bold text-amber-800 leading-none">
              {narrativeData.heroNumber}
            </span>
            <span className="text-lg font-sans font-semibold text-stone-500 uppercase tracking-wide">
              {narrativeData.heroUnit}
            </span>
          </div>

          {/* Lede */}
          <p className="text-base md:text-lg font-serif text-stone-700 leading-relaxed">
            {narrativeData.lede}
          </p>
        </header>

        {/* Narrative body */}
        <div className="space-y-6 text-base md:text-lg font-serif text-stone-700 leading-relaxed">
          {narrativeData.paragraphs.map((para, idx) => {
            // Insert interactive data references in the third paragraph
            if (idx === 2) {
              const parts = para.split('2-mile radius');
              if (parts.length === 2) {
                return (
                  <p key={idx}>
                    {parts[0]}
                    <button
                      onClick={handleCiteClick}
                      className="text-amber-700 underline decoration-dotted underline-offset-2 hover:text-amber-900 transition-colors cursor-pointer"
                    >
                      2-mile radius
                    </button>
                    {parts[1]}
                  </p>
                );
              }
            }
            return <p key={idx}>{para}</p>;
          })}
        </div>

        {/* Inline timeline */}
        <InlineTimeline />

        {/* Map section */}
        <MapPlaceholder />

        {/* Data list: small stats */}
        <div className="mt-8 pt-6 border-t border-stone-200">
          <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-stone-500 mb-3">
            Key metrics at a glance
          </h3>
          <ul className="space-y-2 text-sm font-serif text-stone-600">
            <li className="flex justify-between">
              <span>Total methane prevented</span>
              <span className="font-mono font-semibold text-stone-800">{userStats.methanePreventedKg} kg</span>
            </li>
            <li className="flex justify-between">
              <span>CO₂ equivalent (miles driven)</span>
              <span className="font-mono font-semibold text-stone-800">{userStats.co2EquivalentMilesDriven} miles</span>
            </li>
            <li className="flex justify-between">
              <span>Current streak</span>
              <span className="font-mono font-semibold text-stone-800">{userStats.streakDays} days</span>
            </li>
            <li className="flex justify-between">
              <span>Most wasted category</span>
              <span className="font-mono font-semibold text-stone-800 capitalize">{userStats.mostWastedCategory}</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday produce waste premium</span>
              <span className="font-mono font-semibold text-stone-800">{userStats.sundayProduceWastePct}%</span>
            </li>
          </ul>
        </div>

        {/* Methodology toggle & Save for later */}
        <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-4">
          <button
            onClick={handleMethodologyClick}
            className="text-xs font-sans uppercase tracking-wider text-stone-500 hover:text-stone-700 underline decoration-dotted underline-offset-2 transition-colors"
          >
            Show methodology
          </button>
          <button
            onClick={() => setSavedForLater(!savedForLater)}
            className={`text-xs font-sans uppercase tracking-wider transition-colors underline decoration-dotted underline-offset-2 ${
              savedForLater ? 'text-amber-700' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            {savedForLater ? '★ Saved for later' : '☆ Save for later'}
          </button>
        </div>
      </article>

      {/* Citation modal */}
      <CitationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Source citation"
      >
        <p>
          The 2-mile radius claim is based on spatial analysis of the pilot cohort&apos;s home addresses
          and publicly listed compost site coordinates from the Metro regional government database.
          See: <a href="https://www.oregonmetro.gov/waste-disposal-and-prevention/healthy-living-and-waste-reduction/reducing-waste-work/reducing-0" className="text-amber-700 underline" target="_blank" rel="noopener noreferrer">Metro food waste prevention page</a>.
        </p>
        <p className="mt-2">
          Emissions factors from EPA WARM model v16. The 40% Sunday produce waste figure is derived
          from self-reported logs by pilot participants.
        </p>
      </CitationModal>

      {/* Methodology modal */}
      <CitationModal
        isOpen={methodologyOpen}
        onClose={() => setMethodologyOpen(false)}
        title="Methodology & caveats"
      >
        <p>{methodologyNote}</p>
        <p className="mt-3 text-stone-500">
          <em>Note: All figures are based on a small pilot sample (n=18) and may not generalize.
          Self-reporting bias may inflate diversion rates. The app is under active development.</em>
        </p>
      </CitationModal>
    </main>
  );
}
// works
// fix later
// idk
