import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActivePage = 'archive' | 'sources';

const ARCHIVE_SECTION_LINKS = [
  { id: 'dwa-swiaty', label: 'Dwa Światy' },
  { id: 'kalendarium', label: 'Kalendarium' },
  { id: 'teczki', label: 'Życie za Kurtyną' },
  { id: 'test', label: 'Test' },
];

interface NavbarProps {
  activePage: ActivePage;
  onNavigateToSection: (sectionId: string) => void;
  onNavigateToSources: () => void;
}

export function Navbar({
  activePage,
  onNavigateToSection,
  onNavigateToSources,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateToSection(sectionId);
  };

  const handleSourcesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateToSources();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2EFE9]/15 bg-[#121316]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleSectionClick(e, 'hero')}
          className="font-serif-editorial text-lg font-bold tracking-tight text-[#F2EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9381E]"
        >
          ŻELAZNA KURTYNA
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Nawigacja główna"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#F2EFE9]/75"
        >
          {ARCHIVE_SECTION_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleSectionClick(e, item.id)}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F2EFE9] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9381E]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#/zrodla"
            onClick={handleSourcesClick}
            aria-current={activePage === 'sources' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F2EFE9] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9381E] ${
              activePage === 'sources'
                ? 'text-[#F2EFE9] underline decoration-[#D9381E] decoration-2'
                : ''
            }`}
          >
            Źródła
          </a>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#dwa-swiaty"
            onClick={(e) => handleSectionClick(e, 'dwa-swiaty')}
            className="hidden sm:inline-flex items-center justify-center border border-[#D9381E] bg-[#D9381E] px-4 py-2 text-xs font-semibold tracking-wide text-[#F2EFE9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#b82c16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE9]"
          >
            Otwórz Archiwum
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Zamknij menu nawigacji' : 'Otwórz menu nawigacji'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#F2EFE9]/20 text-[#F2EFE9] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9381E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu mobilne"
          className="border-t border-[#F2EFE9]/15 bg-[#121316] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {ARCHIVE_SECTION_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleSectionClick(e, item.id)}
                  className="block py-2.5 text-sm font-medium text-[#F2EFE9]/85 hover:text-[#F2EFE9]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#/zrodla"
                onClick={handleSourcesClick}
                aria-current={activePage === 'sources' ? 'page' : undefined}
                className={`block py-2.5 text-sm font-medium ${
                  activePage === 'sources'
                    ? 'text-[#F0644E] font-semibold'
                    : 'text-[#F2EFE9]/85 hover:text-[#F2EFE9]'
                }`}
              >
                Źródła i bibliografia
              </a>
            </li>
            <li className="pt-2">
              <a
                href="#dwa-swiaty"
                onClick={(e) => handleSectionClick(e, 'dwa-swiaty')}
                className="inline-flex w-full items-center justify-center border border-[#D9381E] bg-[#D9381E] px-4 py-2.5 text-sm font-semibold text-[#F2EFE9]"
              >
                Otwórz Archiwum
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
