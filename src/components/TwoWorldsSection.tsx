import { useState } from 'react';
import { MapPin, Shield, ArrowLeftRight } from 'lucide-react';
import {
  COMPARISON_METRICS,
  MAP_HOTSPOTS,
  type MapHotspot,
} from '../data/coldWarData';
import { clampComparisonSplit } from '../utils/archiveLogic';

export function TwoWorldsSection() {
  const [selectedMetricId, setSelectedMetricId] = useState<string>(
    COMPARISON_METRICS[0].id
  );
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    MAP_HOTSPOTS[0].id
  );

  const selectedMetric =
    COMPARISON_METRICS.find((m) => m.id === selectedMetricId) ??
    COMPARISON_METRICS[0];
  const activeHotspot: MapHotspot =
    MAP_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? MAP_HOTSPOTS[0];

  const handleSplitChange = (value: number) => {
    setSplitPercent(clampComparisonSplit(value));
  };

  return (
    <section
      id="dwa-swiaty"
      className="border-b border-[#F2EFE9]/15 bg-[#121316] py-16 text-[#F2EFE9] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2EFE9]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-archival text-xs tracking-widest text-[#6E737B] uppercase">
              01. Analiza geopolityczna
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold tracking-tight text-[#F2EFE9] sm:text-4xl">
              Dwa Światy: Zachód kontra Wschód
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#F2EFE9]/75 sm:text-base">
            Porównaj fundamenty obu rywalizujących bloków i wskaż kluczowe miasta na mapie
            zimnowojennego podziału świata, aby otworzyć powiązaną dokumentację archiwalną.
          </p>
        </div>

        {/* Part 1: Interactive Comparison Split-Screen */}
        <div className="mt-10 border border-[#F2EFE9]/15 bg-[#1A1C21] p-5 sm:p-8">
          <div className="flex flex-col gap-5 border-b border-[#F2EFE9]/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Metric Tabs */}
            <div
              role="tablist"
              aria-label="Kategorie porównania bloków"
              className="flex flex-wrap gap-2"
            >
              {COMPARISON_METRICS.map((metric) => {
                const isActive = metric.id === selectedMetric.id;
                return (
                  <button
                    key={metric.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedMetricId(metric.id)}
                    className={`min-h-10 px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9] ${
                      isActive
                        ? 'border-[#F2EFE9] bg-[#F2EFE9] text-[#121316]'
                        : 'border-[#F2EFE9]/20 bg-transparent text-[#F2EFE9]/75 hover:border-[#F2EFE9]/50 hover:text-[#F2EFE9]'
                    }`}
                  >
                    {metric.label}
                  </button>
                );
              })}
            </div>

            {/* Split Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 border border-[#F2EFE9]/15 bg-[#121316] p-1">
                <button
                  type="button"
                  aria-pressed={splitPercent >= 70}
                  onClick={() => handleSplitChange(80)}
                  className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    splitPercent >= 70
                      ? 'bg-[#2B5B84] text-[#F2EFE9]'
                      : 'bg-transparent text-[#F2EFE9]/70 hover:text-[#F2EFE9]'
                  }`}
                >
                  Przewaga Zachodu
                </button>
                <button
                  type="button"
                  aria-pressed={splitPercent > 30 && splitPercent < 70}
                  onClick={() => handleSplitChange(50)}
                  className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    splitPercent > 30 && splitPercent < 70
                      ? 'bg-[#F2EFE9] text-[#121316] font-semibold'
                      : 'bg-transparent text-[#F2EFE9]/70 hover:text-[#F2EFE9]'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  aria-pressed={splitPercent <= 30}
                  onClick={() => handleSplitChange(20)}
                  className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    splitPercent <= 30
                      ? 'bg-[#D9381E] text-[#F2EFE9]'
                      : 'bg-transparent text-[#F2EFE9]/70 hover:text-[#F2EFE9]'
                  }`}
                >
                  Przewaga Wschodu
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Range Slider for Desktop Split */}
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <label
              htmlFor="bloc-split-slider"
              className="font-mono-archival flex items-center gap-2 text-xs text-[#F2EFE9]/70"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#6E737B]" aria-hidden="true" />
              <span>Suwak proporcji widoku porównawczego ({splitPercent}% / {100 - splitPercent}%)</span>
            </label>
            <input
              id="bloc-split-slider"
              type="range"
              min={15}
              max={85}
              value={splitPercent}
              onChange={(e) => handleSplitChange(Number(e.target.value))}
              className="h-2 w-full max-w-xs cursor-pointer accent-[#F2EFE9]"
            />
          </div>

          {/* Dynamic Split-Screen Comparison Grid */}
          <div
            className="mt-6 grid grid-cols-1 gap-4 lg:gap-0 lg:grid-cols-[var(--west-col)_var(--east-col)]"
            style={
              {
                '--west-col': `${splitPercent}%`,
                '--east-col': `${100 - splitPercent}%`,
              } as React.CSSProperties
            }
          >
            {/* Western Bloc */}
            <article className="border border-[#2B5B84]/50 bg-[#121316] p-6 transition-all duration-200 lg:border-r-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2B5B84]/40 pb-3">
                <span className="font-mono-archival text-xs font-semibold tracking-wider text-[#6BA3D6] uppercase">
                  Blok Zachodni · NATO / Plan Marshalla
                </span>
                <Shield className="h-4 w-4 text-[#6BA3D6]" aria-hidden="true" />
              </div>
              <h3 className="font-serif-editorial mt-4 text-xl font-bold text-[#F2EFE9] sm:text-2xl">
                {selectedMetric.westernTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F2EFE9]/80 sm:text-base">
                {selectedMetric.westernSummary}
              </p>
              <p className="font-mono-archival mt-5 border-t border-[#F2EFE9]/10 pt-3 text-xs text-[#6BA3D6]">
                {selectedMetric.westernStats}
              </p>
            </article>

            {/* Eastern Bloc */}
            <article className="border border-[#D9381E]/50 bg-[#161316] p-6 transition-all duration-200">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9381E]/40 pb-3">
                <span className="font-mono-archival text-xs font-semibold tracking-wider text-[#F0644E] uppercase">
                  Blok Wschodni · Układ Warszawski / RWPG
                </span>
                <Shield className="h-4 w-4 text-[#F0644E]" aria-hidden="true" />
              </div>
              <h3 className="font-serif-editorial mt-4 text-xl font-bold text-[#F2EFE9] sm:text-2xl">
                {selectedMetric.easternTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F2EFE9]/80 sm:text-base">
                {selectedMetric.easternSummary}
              </p>
              <p className="font-mono-archival mt-5 border-t border-[#F2EFE9]/10 pt-3 text-xs text-[#F0644E]">
                {selectedMetric.easternStats}
              </p>
            </article>
          </div>
        </div>

        {/* Part 2: Interactive Geopolitical Map + Hotspot Briefing */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Map Canvas */}
          <div className="border border-[#F2EFE9]/15 bg-[#1A1C21] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#F2EFE9]">
                  Mapa Strategiczna Zimnej Wojny
                </h3>
                <p className="font-mono-archival mt-0.5 text-xs text-[#6E737B]">
                  Wybierz miasto na mapie lub z listy poniżej, aby otworzyć raport
                </p>
              </div>
              <div className="font-mono-archival flex flex-wrap items-center gap-4 text-[11px] text-[#F2EFE9]/75">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 bg-[#2B5B84]" aria-hidden="true" />
                  Zachód (NATO)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 bg-[#D9381E]" aria-hidden="true" />
                  Wschód (ZSRR)
                </span>
              </div>
            </div>

            {/* Map SVG + Accessible Hotspot Buttons */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F2EFE9]/15 bg-[#121316]">
              <svg
                viewBox="0 0 720 450"
                className="h-full w-full select-none"
                role="img"
                aria-label="Schematyczna mapa geopolityczna podziału na Blok Zachodni i Blok Wschodni z linią Żelaznej Kurtyny"
              >
                {/* Coordinate grid lines */}
                <g stroke="rgba(242, 239, 233, 0.06)" strokeWidth="1">
                  <line x1="120" y1="0" x2="120" y2="450" />
                  <line x1="240" y1="0" x2="240" y2="450" />
                  <line x1="360" y1="0" x2="360" y2="450" />
                  <line x1="480" y1="0" x2="480" y2="450" />
                  <line x1="600" y1="0" x2="600" y2="450" />
                  <line x1="0" y1="90" x2="720" y2="90" />
                  <line x1="0" y1="180" x2="720" y2="180" />
                  <line x1="0" y1="270" x2="720" y2="270" />
                  <line x1="0" y1="360" x2="720" y2="360" />
                </g>

                {/* North America East Coast Stylized Mass */}
                <path
                  d="M25,130 L125,120 L150,175 L125,245 L95,315 L40,340 L25,260 Z"
                  fill="#1C2836"
                  stroke="#2B5B84"
                  strokeWidth="1.5"
                />

                {/* Atlantic Ocean label & NATO link */}
                <line
                  x1="98"
                  y1="226"
                  x2="265"
                  y2="220"
                  stroke="#2B5B84"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  opacity="0.7"
                />
                <text
                  x="175"
                  y="395"
                  fill="#6E737B"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2"
                >
                  ATLANTYK
                </text>

                {/* Western Europe Landmass */}
                <path
                  d="M240,145 L295,125 L345,148 L352,205 L340,260 L358,315 L315,355 L265,375 L220,340 L218,265 L245,215 L220,175 Z"
                  fill="#1D2A3A"
                  stroke="#2B5B84"
                  strokeWidth="1.5"
                />

                {/* Eastern Europe & USSR Landmass */}
                <path
                  d="M352,148 L415,130 L470,110 L560,75 L685,65 L695,355 L560,365 L495,380 L435,388 L378,348 L358,315 L340,260 L352,205 Z"
                  fill="#291B1B"
                  stroke="#D9381E"
                  strokeWidth="1.5"
                />

                {/* Scandinavia subtle landmass */}
                <path
                  d="M335,45 L395,30 L435,65 L405,115 L350,118 Z"
                  fill="#1E2026"
                  stroke="#6E737B"
                  strokeWidth="1"
                />

                {/* Iron Curtain Line (Szczecin -> Berlin -> Prague border -> Trieste) */}
                <path
                  d="M378,152 L356,205 L346,262 L358,318 L345,348"
                  fill="none"
                  stroke="#F2EFE9"
                  strokeWidth="3"
                />
                <path
                  d="M378,152 L356,205 L346,262 L358,318 L345,348"
                  fill="none"
                  stroke="#D9381E"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />

                {/* Iron Curtain Annotation */}
                <text
                  x="294"
                  y="112"
                  fill="#F2EFE9"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.2"
                >
                  SZCZECIN
                </text>
                <text
                  x="298"
                  y="366"
                  fill="#F2EFE9"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.2"
                >
                  TRIEST
                </text>
                <text
                  x="520"
                  y="245"
                  fill="#F0644E"
                  fontSize="12"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2"
                  opacity="0.85"
                >
                  BLOK WSCHODNI
                </text>
              </svg>

              {/* Accessible HTML Hotspot Buttons positioned accurately over SVG viewBox 720x450 */}
              {MAP_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                const leftPct = (spot.svgX / 720) * 100;
                const topPct = (spot.svgY / 450) * 100;

                const markerTone =
                  spot.bloc === 'west'
                    ? 'border-[#6BA3D6] bg-[#2B5B84]'
                    : spot.bloc === 'border'
                      ? 'border-[#F2EFE9] bg-[#D9381E]'
                      : 'border-[#F0644E] bg-[#D9381E]';

                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    aria-pressed={isSelected}
                    aria-label={`Wybierz ośrodek na mapie: ${spot.city}`}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 text-xs font-semibold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9] ${
                      isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center border-2 ${markerTone} ${
                        isSelected ? 'ring-2 ring-[#F2EFE9]' : ''
                      }`}
                    >
                      <span className="h-1.5 w-1.5 bg-[#F2EFE9]" />
                    </span>
                    <span
                      className={`font-mono-archival px-1.5 py-0.5 text-[11px] whitespace-nowrap border ${
                        isSelected
                          ? 'border-[#F2EFE9] bg-[#F2EFE9] text-[#121316]'
                          : 'border-[#F2EFE9]/25 bg-[#121316]/90 text-[#F2EFE9]'
                      }`}
                    >
                      {spot.city}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick City Selector Row (accessible & easy on mobile) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {MAP_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`min-h-9 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                      isSelected
                        ? 'border-[#F2EFE9] bg-[#F2EFE9] text-[#121316]'
                        : 'border-[#F2EFE9]/20 text-[#F2EFE9]/75 hover:border-[#F2EFE9]/50 hover:text-[#F2EFE9]'
                    }`}
                  >
                    {spot.city}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hotspot Briefing Panel */}
          <aside
            aria-live="polite"
            aria-label={`Raport historyczny dla miasta ${activeHotspot.city}`}
            className="flex flex-col justify-between border border-[#F2EFE9]/15 bg-[#F2EFE9] p-6 text-[#121316] lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#121316]/20 pb-3">
                <span className="font-mono-archival text-xs font-semibold text-[#6E737B]">
                  {activeHotspot.archiveCode} · {activeHotspot.coordinates}
                </span>
                <span
                  className={`font-mono-archival px-2 py-0.5 text-[11px] font-semibold ${
                    activeHotspot.bloc === 'west'
                      ? 'bg-[#2B5B84] text-[#F2EFE9]'
                      : 'bg-[#D9381E] text-[#F2EFE9]'
                  }`}
                >
                  {activeHotspot.years}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#121316]/70">
                <MapPin className="h-4 w-4 text-[#D9381E]" aria-hidden="true" />
                <span>{activeHotspot.blocLabel}</span>
              </div>

              <h3 className="font-serif-editorial mt-2 text-2xl font-bold text-[#121316] sm:text-3xl">
                {activeHotspot.city}
              </h3>
              <p className="font-mono-archival mt-0.5 text-xs text-[#6E737B]">
                {activeHotspot.country}
              </p>

              <p className="mt-4 text-sm font-semibold text-[#121316]">
                {activeHotspot.headline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#121316]/85">
                {activeHotspot.context}
              </p>

              <div className="mt-5 border-t border-[#121316]/15 pt-4">
                <h4 className="font-mono-archival text-xs font-semibold tracking-wider text-[#6E737B] uppercase">
                  Kluczowe wydarzenia
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-[#121316]/90">
                  {activeHotspot.keyEvents.map((ev) => (
                    <li key={ev} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D9381E]"
                        aria-hidden="true"
                      />
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="font-mono-archival mt-6 border-t border-[#121316]/15 pt-3 text-[11px] text-[#6E737B]">
              Źródło: Zbiór kartograficzny projektu „Żelazna Kurtyna”
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
