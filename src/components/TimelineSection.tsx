import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TIMELINE_EVENTS, type TimelineCategory } from '../data/coldWarData';
import { filterTimelineEvents } from '../utils/archiveLogic';

const CATEGORIES: TimelineCategory[] = [
  'Wszystkie',
  'Polityka',
  'Kryzysy',
  'Opór i Solidarność',
  'Upadek',
];

export function TimelineSection() {
  const [activeCategory, setActiveCategory] =
    useState<TimelineCategory>('Wszystkie');
  const [expandedId, setExpandedId] = useState<string | null>(
    TIMELINE_EVENTS[0].id
  );

  const visibleEvents = filterTimelineEvents(TIMELINE_EVENTS, activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="kalendarium"
      className="border-b border-[#121316]/15 bg-[#F2EFE9] bg-blueprint-light py-16 text-[#121316] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#121316]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-archival text-xs tracking-widest text-[#6E737B] uppercase">
              02. Chronologia wydarzeń
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold tracking-tight text-[#121316] sm:text-4xl">
              Kalendarium: 1945–1991
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#121316]/75 sm:text-base">
            Od konferencji jałtańskiej po rozwiązanie Związku Radzieckiego. Przefiltruj oś czasu
            według kategorii tematycznych i otwórz notatki archiwalne poszczególnych dat.
          </p>
        </div>

        {/* Interactive Filter Controls + Metadata Count */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filtruj wydarzenia na osi czasu według kategorii"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-10 px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316] ${
                    isActive
                      ? 'border-[#121316] bg-[#121316] text-[#F2EFE9]'
                      : 'border-[#121316]/25 bg-[#EAE5DC] text-[#121316]/80 hover:border-[#121316]/60 hover:text-[#121316]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-mono-archival text-xs text-[#6E737B] tabular-nums">
            Wyświetlono {visibleEvents.length} z {TIMELINE_EVENTS.length} dokumentów
          </p>
        </div>

        {/* Editorial Timeline List */}
        <div className="mt-10 divide-y divide-[#121316]/15 border-y border-[#121316]/20 bg-[#F2EFE9]/90">
          {visibleEvents.map((event) => {
            const isExpanded = expandedId === event.id;
            return (
              <article
                key={event.id}
                className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-6 sm:px-4"
              >
                {/* Left Column: Year & Date */}
                <div className="sm:col-span-3">
                  <div className="font-mono-archival text-3xl font-bold tracking-tight text-[#D9381E] tabular-nums sm:text-4xl">
                    {event.year}
                  </div>
                  <p className="font-mono-archival mt-1 text-xs text-[#121316]/70">
                    {event.dateFull}
                  </p>
                </div>

                {/* Middle Column: Content & Expandable Dossier */}
                <div className="sm:col-span-9">
                  {/* Unboxed clean metadata line */}
                  <div className="font-mono-archival flex flex-wrap items-center gap-2 text-xs text-[#6E737B]">
                    <span className="font-semibold text-[#121316]">
                      {event.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{event.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{event.archiveRef}</span>
                  </div>

                  <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-serif-editorial text-xl font-bold text-[#121316] sm:text-2xl">
                        {event.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#121316]/85 sm:text-base">
                        {event.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(event.id)}
                      className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start border border-[#121316]/30 bg-[#EAE5DC] px-3.5 py-2 text-xs font-semibold text-[#121316] whitespace-nowrap transition-colors duration-150 hover:border-[#121316] hover:bg-[#121316] hover:text-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316]"
                    >
                      <span>{isExpanded ? 'Zwiń notatkę' : 'Czytaj notatkę'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-5 border border-[#121316]/20 bg-[#EAE5DC] p-5">
                      <p className="text-sm leading-relaxed text-[#121316]/90 sm:text-base">
                        {event.details}
                      </p>
                      <p className="mt-4 border-t border-[#121316]/15 pt-3 text-xs leading-relaxed text-[#121316]/80">
                        <span className="font-mono-archival font-semibold uppercase text-[#D9381E]">
                          Znaczenie historyczne:{' '}
                        </span>
                        {event.significance}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
