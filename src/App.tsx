import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { portfolioData, type SectionId } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { SummerAtmosphere } from './components/SummerAtmosphere';
import { PaperGrain } from './components/ui/PaperGrain';
import { SummerCurvedRibbon } from './components/ui/SummerCurvedRibbon';
import { VelocityTickerBand } from './components/ui/VelocityTickerBand';
import { LemonadeCraftingRail } from './components/scroll/LemonadeCraftingRail';
import { MiniLemonadeProgress } from './components/scroll/MiniLemonadeProgress';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { JourneySection } from './components/sections/JourneySection';
import { ReflectionSection } from './components/sections/ReflectionSection';
import { ContactSection } from './components/sections/ContactSection';

const SECTION_IDS: SectionId[] = [
  'mo-dau',
  'minh-la-ai',
  'hanh-trinh',
  'nhin-lai',
  'lien-he',
];

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('mo-dau');
  const [fizzTrigger, setFizzTrigger] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth vertical scroll via Lenis (disabled when prefers-reduced-motion is enabled)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      smoothWheel: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches && lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smart navbar active section tracking via IntersectionObserver + bottom-of-page check
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const ratios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id as SectionId, entry.intersectionRatio);
        }

        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 48;
        if (atBottom) {
          setActiveSection('lien-he');
          return;
        }

        let bestId: SectionId | null = null;
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleScrollBounds = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection('lien-he');
      } else if (window.scrollY < 80) {
        setActiveSection('mo-dau');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(`#${id}`, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const handleModalOpenChange = useCallback((isOpen: boolean) => {
    setIsModalOpen(isOpen);
    if (!lenisRef.current) return;
    if (isOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  const handleStageSwitch = useCallback((stageIndex: number) => {
    setActiveStageIndex(stageIndex);
    setFizzTrigger((prev) => prev + 1);
  }, []);

  const handleScrollToTop = useCallback(() => {
    setActiveSection('mo-dau');
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: prefersReduced });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-sunlight text-ink">
      <a
        href="#mo-dau"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-sm focus:bg-orchard focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-sunlight"
      >
        Chuyển đến nội dung chính
      </a>

      <SummerAtmosphere fizzTrigger={fizzTrigger} />
      <PaperGrain />
      <LemonadeCraftingRail
        activeStageIndex={activeStageIndex}
        stagePulseKey={fizzTrigger}
      />
      <MiniLemonadeProgress
        onScrollToTop={handleScrollToTop}
        hidden={isModalOpen}
      />

      <Navbar
        brandName={portfolioData.personal.displayName}
        items={portfolioData.navItems}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="relative z-10">
        <HeroSection
          hero={portfolioData.hero}
          personal={portfolioData.personal}
        />
        <AboutSection about={portfolioData.about} />
        <SummerCurvedRibbon />
        <JourneySection
          journey={portfolioData.journey}
          onModalOpenChange={handleModalOpenChange}
          onStageSwitch={handleStageSwitch}
        />
        <VelocityTickerBand />
        <ReflectionSection reflection={portfolioData.reflection} />
      </main>

      <ContactSection
        contact={portfolioData.contact}
        personal={portfolioData.personal}
      />
    </div>
  );
}

export default App;
