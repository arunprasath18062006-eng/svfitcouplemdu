import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, type Language, type NavSectionId, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  content: SiteContent;
  activeSection: NavSectionId;
  scrollProgress: number;
  isScrolled: boolean;
  onNavigate: (id: NavSectionId) => void;
}

export function Header({
  language,
  onLanguageChange,
  content,
  activeSection,
  scrollProgress,
  isScrolled,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on Escape or viewport resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: NavSectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 bg-gradient-to-r from-obsidian via-[#141D18] to-obsidian backdrop-blur-md border-b border-obsidian-border transition-shadow duration-200 ${
        isScrolled || mobileMenuOpen ? 'shadow-2xl' : ''
      }`}
    >
      {/* Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-champagne via-champagne-soft to-champagne transition-[width] duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Tier: Brand Emblem & Wordmark + Language Switcher + CTA / Mobile Toggle */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-2 sm:py-2.5 lg:py-2 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex-1 min-w-0 flex items-center gap-2 sm:gap-3.5 lg:gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-md group"
          aria-label="SV FITCOUPLE MDU Home"
        >
          <SafeImage
            src={ASSETS.logo}
            alt="SV FITCOUPLE MDU Stronger Together Logo"
            loading="eager"
            decoding="async"
            fallbackLabel="SV"
            className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 rounded-full object-contain bg-obsidian border-2 lg:border-[3px] border-champagne shadow-[0_0_20px_rgba(229,199,107,0.45)] shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <span className="font-brand text-[15px] min-[390px]:text-[17px] sm:text-[22px] md:text-[24px] lg:text-[28px] xl:text-[40px] leading-tight xl:leading-none font-black tracking-[0.015em] sm:tracking-[0.03em] xl:tracking-[0.04em] uppercase truncate sm:whitespace-normal lg:whitespace-nowrap bg-gradient-to-r from-pure-white via-champagne-soft to-champagne bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(229,199,107,0.35)]">
              SV FITCOUPLE MDU
            </span>
            <div className="flex items-center gap-3 mt-0.5 lg:mt-1 min-w-0">
              <span className="font-display text-[9px] min-[390px]:text-[10px] sm:text-[11px] lg:text-[13px] xl:text-[15px] font-bold tracking-[0.05em] sm:tracking-[0.12em] xl:tracking-[0.18em] uppercase leading-tight truncate text-champagne">
                {content.brandTagline[0]}
                <span className="text-ivory/60 mx-1 sm:mx-1.5" aria-hidden="true">
                  |
                </span>
                <span className="text-ivory">{content.brandTagline[1]}</span>
                <span className="text-ivory/60 mx-1 sm:mx-1.5" aria-hidden="true">
                  |
                </span>
                {content.brandTagline[2]}
              </span>
              <span
                aria-hidden="true"
                className="hidden xl:block h-[2px] flex-1 rounded-full bg-gradient-to-r from-champagne/90 via-champagne/40 to-transparent"
              />
            </div>
          </div>
        </a>

        <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-full bg-obsidian-card border border-champagne/40 p-0.5 sm:p-1 shadow-md"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 min-h-[32px] sm:min-h-[34px] rounded-full font-label text-[11px] sm:text-[12px] font-bold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer ${
                language === 'en'
                  ? 'bg-champagne text-obsidian'
                  : 'text-ivory hover:text-champagne'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ta')}
              aria-pressed={language === 'ta'}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 min-h-[32px] sm:min-h-[34px] rounded-full font-label text-[11px] sm:text-[12px] font-bold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer ${
                language === 'ta'
                  ? 'bg-champagne text-obsidian'
                  : 'text-ivory hover:text-champagne'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden lg:inline-flex items-center justify-center rounded-full bg-champagne text-obsidian px-4 xl:px-6 py-2.5 xl:py-3 font-label text-[12px] xl:text-[13px] font-bold tracking-wide whitespace-nowrap shrink-0 shadow-lg transition-all duration-150 hover:bg-champagne-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne max-w-[240px] truncate"
          >
            {content.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-champagne/40 bg-obsidian-card text-champagne hover:bg-obsidian-border transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Tier: Tablet & Desktop Navigation Bar */}
      <div className="hidden md:block border-t border-obsidian-border/70 bg-obsidian/95">
        <nav
          aria-label="Primary navigation"
          className="max-w-6xl mx-auto px-4 lg:px-8 py-2 lg:py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-4 gap-y-1.5 lg:gap-x-5 xl:gap-x-8"
        >
          {content.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`font-label text-[13px] lg:text-[14px] xl:text-[16px] font-bold border-b-2 pb-0.5 lg:pb-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-champagne ${
                  isActive
                    ? 'text-champagne border-champagne'
                    : 'text-ivory/90 border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mobile Collapsible Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-obsidian/98 border-t border-obsidian-border px-4 py-4 max-h-[calc(100vh-80px)] overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {content.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center min-h-[44px] px-3 rounded-lg font-label text-[15px] font-bold transition-colors ${
                    isActive
                      ? 'bg-champagne/15 text-champagne'
                      : 'text-ivory hover:bg-obsidian-card hover:text-champagne'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="mt-3 flex items-center justify-center min-h-[46px] rounded-full bg-champagne text-obsidian px-5 py-3 font-label text-[14px] font-extrabold text-center shadow-lg hover:bg-champagne-soft transition-colors"
            >
              {content.bookCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
