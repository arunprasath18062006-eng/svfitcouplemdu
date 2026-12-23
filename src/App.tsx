import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  CONTENT,
  type Language,
  type NavSectionId,
} from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PillarsBand } from './components/PillarsBand';
import { AboutSection } from './components/AboutSection';
import { EvaluationSection } from './components/EvaluationSection';
import { ProgrammesSection } from './components/ProgrammesSection';
import { WellnessLivingSection } from './components/WellnessLivingSection';
import { CoachingSection } from './components/CoachingSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { EmotionalSection } from './components/EmotionalSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'evaluation',
  'programmes',
  'coaching',
  'contact',
];

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('sv_fitcouple_lang');
    return saved === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Free Wellness Evaluation');
  const [selectionTrigger, setSelectionTrigger] = useState(0);

  const content = CONTENT[language];

  // Sync document language, title, and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    document.title = content.metaTitle;
    try {
      localStorage.setItem('sv_fitcouple_lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language, content.metaTitle]);

  // Measure sticky header height dynamically so hero padding and scroll offsets never overlap
  useEffect(() => {
    const header = document.getElementById('site-header');
    if (!header) return;

    const updateHeaderHeight = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty('--header-height', `${height}px`);
      }
    };

    updateHeaderHeight();

    let observer: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(updateHeaderHeight);
      observer.observe(header);
    }
    window.addEventListener('resize', updateHeaderHeight, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, [language]);

  // Scroll progress bar, header shadow, and back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        setScrollProgress(pct);
      }
      setIsScrolled(scrollTop > 24);
      setShowBackToTop(scrollTop > 560);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id') as NavSectionId | null;
            if (id && SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    const header = document.getElementById('site-header');
    const headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
    const target = document.getElementById(id);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      return;
    }

    if (target) {
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerHeight
      );
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
      setActiveSection(id);
    }
  }, []);

  const handleSelectProgramme = useCallback(
    (topicValue: string) => {
      setSelectedTopic(topicValue);
      setSelectionTrigger((n) => n + 1);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-body overflow-x-clip">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        content={content}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        isScrolled={isScrolled}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection content={content.hero} onNavigate={handleNavigate} />
        <PillarsBand pillars={content.pillars} />
        <AboutSection content={content.about} onNavigate={handleNavigate} />
        <EvaluationSection content={content.evaluation} onNavigate={handleNavigate} />
        <ProgrammesSection
          content={content.programmes}
          onSelectProgramme={handleSelectProgramme}
        />
        <WellnessLivingSection content={content.living} />
        <CoachingSection content={content.coaching} onNavigate={handleNavigate} />
        <WhyChooseSection content={content.whyChoose} />
        <EmotionalSection content={content.emotional} />
        <ContactSection
          content={content.contact}
          selectedTopic={selectedTopic}
          selectionTrigger={selectionTrigger}
          onTopicChange={setSelectedTopic}
        />
      </main>

      <Footer
        content={content.footer}
        nav={content.nav}
        onNavigate={handleNavigate}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-obsidian/95 text-champagne border border-champagne/60 shadow-xl transition-all duration-150 hover:bg-champagne hover:text-obsidian hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
