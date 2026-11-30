import { ArrowDown } from 'lucide-react';
import { CHURCHILL_TELEGRAM } from '../data/coldWarData';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#F2EFE9]/15 bg-[#121316] bg-blueprint-dark text-[#F2EFE9]"
    >
      <div className="bg-film-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-between px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Top editorial archival metadata line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EFE9]/15 pb-5">
          <div className="font-mono-archival flex flex-wrap items-center gap-2 text-xs text-[#F2EFE9]/70">
            <span>Archiwum Zimnej Wojny</span>
            <span aria-hidden="true">·</span>
            <span>Europa 1945–1991</span>
            <span aria-hidden="true">·</span>
            <span>Sygnatura: ZK-1946-1989</span>
          </div>

          <span className="font-mono-archival archival-stamp inline-block px-2.5 py-1 text-xs font-semibold text-[#D9381E]">
            ODTAJNIONE
          </span>
        </div>

        {/* Main Split Composition: Editorial Title + Vintage Telegram */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono-archival mb-4 text-xs tracking-[0.18em] text-[#6E737B] uppercase">
              Dossier historyczne · Kontynent podzielony
            </p>
            <h1 className="font-serif-editorial text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-[3.5rem]">
              ŻELAZNA KURTYNA: Podzielony Kontynent (1945–1989)
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F2EFE9]/80 sm:text-lg">
              Przez ponad cztery dekady Europę przecinała szczelnie strzeżona granica polityczna,
              militarna i ideologiczna. Poznaj mechanizmy podziału na Blok Zachodni i Blok Wschodni,
              przełomowe kryzysy oraz codzienność milionów ludzi żyjących za drutem kolczastym i cenzurą.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#dwa-swiaty"
                className="inline-flex min-h-11 items-center gap-3 border border-[#D9381E] bg-[#D9381E] px-6 py-3 text-sm font-semibold tracking-wide text-[#F2EFE9] transition-colors duration-150 hover:bg-[#b82c16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9]"
              >
                <span>Otwórz Archiwum</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#test"
                className="inline-flex min-h-11 items-center border border-[#F2EFE9]/25 px-5 py-3 text-sm font-medium text-[#F2EFE9]/85 transition-colors duration-150 hover:border-[#F2EFE9]/60 hover:text-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9]"
              >
                Sprawdź wiedzę w teście
              </a>
            </div>
          </div>

          {/* Vintage Telegram Card */}
          <div className="lg:col-span-5">
            <aside
              aria-label="Depesza historyczna z przemówienia Winstona Churchilla w Fulton"
              className="border border-[#121316]/20 bg-[#F2EFE9] p-6 text-[#121316] shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#121316]/20 pb-3">
                <div>
                  <p className="font-mono-archival text-[11px] font-semibold tracking-wider text-[#6E737B]">
                    TELEGRAM ARCHIWALNY
                  </p>
                  <p className="font-mono-archival mt-0.5 text-xs font-medium text-[#121316]">
                    {CHURCHILL_TELEGRAM.archiveId}
                  </p>
                </div>
                <span className="font-mono-archival border border-[#D9381E] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#D9381E]">
                  FULTON 1946
                </span>
              </div>

              <div className="font-mono-archival mt-3 space-y-1 border-b border-dashed border-[#121316]/25 pb-3 text-[11px] text-[#121316]/75">
                <p>NADAWCA: {CHURCHILL_TELEGRAM.sender}</p>
                <p>DATA: {CHURCHILL_TELEGRAM.date}</p>
              </div>

              <blockquote className="font-serif-editorial mt-4 text-lg italic leading-relaxed text-[#121316] sm:text-xl">
                „{CHURCHILL_TELEGRAM.quote}”
              </blockquote>

              <p className="mt-4 border-t border-[#121316]/15 pt-3 text-xs leading-relaxed text-[#121316]/75">
                {CHURCHILL_TELEGRAM.note}
              </p>
            </aside>
          </div>
        </div>

        {/* Bottom Archival Milestones Strip (unboxed typographic metadata) */}
        <div className="border-t border-[#F2EFE9]/15 pt-5">
          <div className="font-mono-archival flex flex-wrap items-center justify-between gap-4 text-xs text-[#F2EFE9]/65">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>1945 · Konferencja w Jałcie</span>
              <span aria-hidden="true">/</span>
              <span>1948 · Blokada Berlina</span>
              <span aria-hidden="true">/</span>
              <span>1961 · Budowa Muru</span>
              <span aria-hidden="true">/</span>
              <span>1980 · Narodziny Solidarności</span>
              <span aria-hidden="true">/</span>
              <span>1989 · Upadek Żelaznej Kurtyny</span>
            </div>
            <span>6 ośrodków · 9 wydarzeń · 4 teczki</span>
          </div>
        </div>
      </div>
    </section>
  );
}
