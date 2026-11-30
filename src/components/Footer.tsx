import type { ActivePage } from './Navbar';

interface FooterProps {
  activePage: ActivePage;
  onNavigateToSection: (sectionId: string) => void;
  onNavigateToSources: () => void;
}

export function Footer({
  activePage,
  onNavigateToSection,
  onNavigateToSources,
}: FooterProps) {
  const handleSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigateToSection(sectionId);
  };

  const handleSources = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateToSources();
  };

  return (
    <footer className="border-t border-[#F2EFE9]/15 bg-[#121316] py-10 text-[#F2EFE9]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-serif-editorial text-lg font-bold text-[#F2EFE9]">
            ŻELAZNA KURTYNA: Podzielony Kontynent (1945–1989)
          </p>
          <p className="mt-1 text-xs text-[#6E737B]">
            Edukacyjne archiwum historyczne poświęcone dziejom Europy w okresie zimnej wojny.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#F2EFE9]/75">
          <a
            href="#hero"
            onClick={(e) => handleSection(e, 'hero')}
            className="hover:text-[#F2EFE9] hover:underline underline-offset-4"
          >
            Powrót na górę
          </a>
          <a
            href="#dwa-swiaty"
            onClick={(e) => handleSection(e, 'dwa-swiaty')}
            className="hover:text-[#F2EFE9] hover:underline underline-offset-4"
          >
            Dwa Światy
          </a>
          <a
            href="#kalendarium"
            onClick={(e) => handleSection(e, 'kalendarium')}
            className="hover:text-[#F2EFE9] hover:underline underline-offset-4"
          >
            Kalendarium
          </a>
          <a
            href="#teczki"
            onClick={(e) => handleSection(e, 'teczki')}
            className="hover:text-[#F2EFE9] hover:underline underline-offset-4"
          >
            Teczki
          </a>
          <a
            href="#test"
            onClick={(e) => handleSection(e, 'test')}
            className="hover:text-[#F2EFE9] hover:underline underline-offset-4"
          >
            Test
          </a>
          <a
            href="#/zrodla"
            onClick={handleSources}
            aria-current={activePage === 'sources' ? 'page' : undefined}
            className={`hover:text-[#F2EFE9] hover:underline underline-offset-4 ${
              activePage === 'sources' ? 'text-[#F2EFE9] font-semibold underline' : ''
            }`}
          >
            Źródła
          </a>
        </div>
      </div>
    </footer>
  );
}
