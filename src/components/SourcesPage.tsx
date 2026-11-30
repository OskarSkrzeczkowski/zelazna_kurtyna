import { useState } from 'react';
import { ArrowLeft, ExternalLink, Copy, Check, BookOpen, Clock } from 'lucide-react';
import {
  ACCESS_DATE_DISPLAY,
  HISTORICAL_SOURCES,
  type HistoricalSource,
  type SourceCategory,
} from '../data/sourcesData';
import { filterSources, formatSourceCitation } from '../utils/archiveLogic';

const SOURCE_CATEGORIES: SourceCategory[] = [
  'Wszystkie',
  'Źródła pierwotne',
  'Archiwa i muzea',
  'Opracowania i portale',
  'Literatura naukowa',
];

interface SourcesPageProps {
  onBackToArchive: () => void;
}

export function SourcesPage({ onBackToArchive }: SourcesPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<SourceCategory>('Wszystkie');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const visibleSources = filterSources(HISTORICAL_SOURCES, activeCategory);

  const handleCopyCitation = async (source: HistoricalSource) => {
    const text = formatSourceCitation(source);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(source.id);
      setTimeout(() => setCopiedId((prev) => (prev === source.id ? null : prev)), 2000);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  };

  const handleCopyAll = async () => {
    const allCitations = visibleSources
      .map((s, idx) => `${idx + 1}. ${formatSourceCitation(s)}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(allCitations);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  };

  return (
    <section
      aria-label="Podstrona: Źródła historyczne i bibliografia"
      className="min-h-[calc(100vh-8rem)] bg-[#F2EFE9] bg-blueprint-light py-12 text-[#121316] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Return Control & Verification Date */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#121316]/20 pb-6">
          <button
            type="button"
            onClick={onBackToArchive}
            className="inline-flex min-h-10 items-center gap-2 border border-[#121316]/30 bg-[#EAE5DC] px-4 py-2 text-xs font-semibold text-[#121316] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#121316] hover:bg-[#121316] hover:text-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Powrót do Archiwum Głównego</span>
          </button>

          <div className="font-mono-archival flex items-center gap-2 text-xs text-[#121316]/80">
            <Clock className="h-3.5 w-3.5 text-[#D9381E]" aria-hidden="true" />
            <span>Ostatnia weryfikacja odnośników: {ACCESS_DATE_DISPLAY}</span>
          </div>
        </div>

        {/* Editorial Subpage Header */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-[#121316]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-archival text-xs tracking-widest text-[#6E737B] uppercase">
              05. Dokumentacja i bibliografia
            </p>
            <h1 className="font-serif-editorial mt-2 text-3xl font-bold tracking-tight text-[#121316] sm:text-5xl">
              Źródła Historyczne i Przypisy
            </h1>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#121316]/80 sm:text-base">
            Zestawienie źródeł pierwotnych, zasobów muzealnych, opracowań akademickich oraz
            zweryfikowanych adresów internetowych opatrzonych aktualną datą dostępu zgodnie
            z wymogami przypisu bibliograficznego.
          </p>
        </div>

        {/* Filter Bar + Copy All Action */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtruj źródła według rodzaju"
            className="flex flex-wrap gap-2"
          >
            {SOURCE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-10 px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316] ${
                    isActive
                      ? 'border-[#121316] bg-[#121316] text-[#F2EFE9]'
                      : 'border-[#121316]/25 bg-[#EAE5DC] text-[#121316]/85 hover:border-[#121316]/60 hover:text-[#121316]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono-archival text-xs text-[#6E737B] tabular-nums">
              Pozycje bibliograficzne: {visibleSources.length} z {HISTORICAL_SOURCES.length}
            </span>

            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex min-h-10 items-center gap-2 border border-[#121316] bg-[#121316] px-4 py-2 text-xs font-semibold text-[#F2EFE9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2a2d34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316]"
            >
              {copiedAll ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#6BA3D6]" aria-hidden="true" />
                  <span>Skopiowano listę</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kopiuj całą bibliografię</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Sources Bibliography List */}
        <div className="mt-8 divide-y divide-[#121316]/15 border-y border-[#121316]/20 bg-[#F2EFE9]">
          {visibleSources.map((source) => {
            const isCopied = copiedId === source.id;
            return (
              <article
                key={source.id}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-6 sm:px-4"
              >
                {/* Left Column: Archive Code & Category */}
                <div className="sm:col-span-3">
                  <div className="font-mono-archival text-sm font-bold text-[#D9381E] tabular-nums">
                    {source.archiveCode}
                  </div>
                  <p className="font-mono-archival mt-1 text-xs font-semibold text-[#121316]">
                    {source.category}
                  </p>
                  {source.accessDate && (
                    <p className="font-mono-archival mt-2 text-xs text-[#121316]/75 tabular-nums">
                      Data dostępu:{' '}
                      <time dateTime={source.accessTimestampIso}>
                        {source.accessDate}
                      </time>
                    </p>
                  )}
                </div>

                {/* Right Column: Citation Details, URL, Timestamp, Copy Button */}
                <div className="sm:col-span-9">
                  <div className="font-mono-archival flex flex-wrap items-center gap-2 text-xs text-[#6E737B]">
                    <span className="font-medium text-[#121316]/85">
                      {source.authorOrInstitution}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Wykorzystano w: {source.usedInSections}</span>
                  </div>

                  <h2 className="font-serif-editorial mt-2 text-xl font-bold text-[#121316] sm:text-2xl">
                    {source.title}
                  </h2>

                  <p className="mt-1 text-xs font-medium text-[#6E737B]">
                    {source.publicationInfo}
                  </p>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#121316]/85 sm:text-base">
                    {source.description}
                  </p>

                  {/* Link + Mandatory Access Timestamp Bar */}
                  <div className="mt-4 flex flex-col gap-3 border-t border-[#121316]/15 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                    {source.url ? (
                      <div className="flex flex-col gap-1 min-w-0">
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B5B84] underline underline-offset-4 hover:text-[#121316] break-all"
                        >
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{source.url}</span>
                        </a>
                        <span className="font-mono-archival text-[11px] text-[#121316]/70 tabular-nums">
                          [dostęp: {source.accessDate}, stan z dnia 30 listopada 2026 r.]
                        </span>
                      </div>
                    ) : (
                      <div className="font-mono-archival flex items-center gap-1.5 text-xs text-[#6E737B]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Publikacja drukowana (bibliografia tradycyjna)</span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(source)}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 self-start border border-[#121316]/25 bg-[#EAE5DC] px-3 py-1.5 text-xs font-semibold text-[#121316] whitespace-nowrap transition-colors duration-150 hover:border-[#121316] hover:bg-[#121316] hover:text-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121316]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Skopiowano przypis</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopiuj przypis</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
