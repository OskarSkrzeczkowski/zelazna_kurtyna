import { useState } from 'react';
import { FolderOpen, FolderClosed, FileText } from 'lucide-react';
import { ARCHIVAL_DOSSIERS } from '../data/coldWarData';

export function DossiersSection() {
  const [openDossiers, setOpenDossiers] = useState<Record<string, boolean>>({
    'censorship-rfe': true,
  });

  const toggleDossier = (id: string) => {
    setOpenDossiers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="teczki"
      className="border-b border-[#F2EFE9]/15 bg-[#121316] bg-blueprint-dark py-16 text-[#F2EFE9] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2EFE9]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-archival text-xs tracking-widest text-[#6E737B] uppercase">
              03. Akta życia codziennego
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold tracking-tight text-[#F2EFE9] sm:text-4xl">
              Życie za Kurtyną: Teczki Archiwalne
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#F2EFE9]/75 sm:text-base">
            Zajrzyj do odtajnionych dokumentów opisujących realia codzienności w państwach bloku
            wschodniego: cenzurę, gospodarkę niedoboru, kontrolę paszportową i podziemną kulturę.
          </p>
        </div>

        {/* 2x2 Archival Dossier Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ARCHIVAL_DOSSIERS.map((dossier) => {
            const isOpen = Boolean(openDossiers[dossier.id]);
            return (
              <article
                key={dossier.id}
                className="flex flex-col justify-between border border-[#F2EFE9]/20 bg-[#1A1C21]"
              >
                {/* Folder Top Tab */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EFE9]/15 bg-[#121316] px-5 py-3">
                  <div className="font-mono-archival flex items-center gap-2 text-xs text-[#F2EFE9]/80">
                    <FileText className="h-3.5 w-3.5 text-[#D9381E]" aria-hidden="true" />
                    <span>{dossier.fileCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dossier.years}</span>
                  </div>
                  <span className="font-mono-archival archival-stamp px-2 py-0.5 text-[10px] font-semibold text-[#D9381E]">
                    {dossier.classification}
                  </span>
                </div>

                {/* Folder Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono-archival text-xs text-[#6E737B]">
                      {dossier.keyTerm}
                    </p>
                    <h3 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#F2EFE9]">
                      {dossier.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#F2EFE9]/70">
                      {dossier.subtitle}
                    </p>

                    {!isOpen ? (
                      <div className="mt-4 border-t border-[#F2EFE9]/10 pt-4">
                        <p className="text-sm leading-relaxed text-[#F2EFE9]/85 sm:text-base">
                          {dossier.frontSummary}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-4 border-t border-[#F2EFE9]/10 pt-4">
                        <p className="text-sm leading-relaxed text-[#F2EFE9]/90 sm:text-base">
                          {dossier.backAnalysis}
                        </p>

                        {/* Primary Source Excerpt on Archival Paper Slip */}
                        <blockquote className="border border-[#121316]/20 bg-[#F2EFE9] p-4 text-[#121316]">
                          <p className="font-serif-editorial text-sm italic leading-relaxed sm:text-base">
                            {dossier.primarySourceQuote}
                          </p>
                          <footer className="font-mono-archival mt-2 text-[11px] text-[#6E737B]">
                            — {dossier.primarySourceAuthor}
                          </footer>
                        </blockquote>

                        <ul className="space-y-2 text-xs leading-relaxed text-[#F2EFE9]/80 sm:text-sm">
                          {dossier.archivalFacts.map((fact) => (
                            <li key={fact} className="flex items-start gap-2.5">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D9381E]"
                                aria-hidden="true"
                              />
                              <span>{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F2EFE9]/10 pt-4">
                    <span className="font-mono-archival text-xs text-[#6E737B]">
                      {isOpen ? 'Status akt: otwarte' : 'Status akt: skrót okładki'}
                    </span>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDossier(dossier.id)}
                      className={`inline-flex min-h-10 items-center gap-2 border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9] ${
                        isOpen
                          ? 'border-[#F2EFE9] bg-[#F2EFE9] text-[#121316] hover:bg-[#EAE5DC]'
                          : 'border-[#D9381E] bg-[#D9381E] text-[#F2EFE9] hover:bg-[#b82c16]'
                      }`}
                    >
                      {isOpen ? (
                        <>
                          <FolderClosed className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Zamknij teczkę</span>
                        </>
                      ) : (
                        <>
                          <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Otwórz teczkę</span>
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
