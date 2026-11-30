import { useEffect, useState } from 'react';
import { Navbar, type ActivePage } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TwoWorldsSection } from './components/TwoWorldsSection';
import { TimelineSection } from './components/TimelineSection';
import { DossiersSection } from './components/DossiersSection';
import { QuizSection } from './components/QuizSection';
import { SourcesPage } from './components/SourcesPage';
import { Footer } from './components/Footer';

function getPageFromHash(): ActivePage {
  if (typeof window === 'undefined') {
    return 'archive';
  }
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/zrodla' || hash === '#zrodla') {
    return 'sources';
  }
  return 'archive';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToSources = () => {
    setActivePage('sources');
    if (window.location.hash !== '#/zrodla') {
      window.history.pushState(null, '', '#/zrodla');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId: string) => {
    const needsSwitch = activePage !== 'archive';
    setActivePage('archive');
    window.history.pushState(null, '', `#${sectionId}`);

    if (needsSwitch) {
      requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#F2EFE9]">
      <Navbar
        activePage={activePage}
        onNavigateToSection={navigateToSection}
        onNavigateToSources={navigateToSources}
      />
      <main>
        {activePage === 'sources' ? (
          <SourcesPage onBackToArchive={() => navigateToSection('hero')} />
        ) : (
          <>
            <HeroSection />
            <TwoWorldsSection />
            <TimelineSection />
            <DossiersSection />
            <QuizSection />
          </>
        )}
      </main>
      <Footer
        activePage={activePage}
        onNavigateToSection={navigateToSection}
        onNavigateToSources={navigateToSources}
      />
    </div>
  );
}
