import { ArrowUpRight, Flower2 } from 'lucide-react';
import { ASSETS, type NavSectionId, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  content: SiteContent['hero'];
  onNavigate: (id: NavSectionId) => void;
}

export function HeroSection({ content, onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center bg-obsidian pt-[calc(var(--header-height)+1.75rem)] sm:pt-[calc(var(--header-height)+2.5rem)] lg:pt-[calc(var(--header-height)+3rem)] pb-12 sm:pb-16 lg:pb-28 overflow-hidden"
    >
      {/* Grand Motion Wellness Background */}
      <SafeImage
        src={ASSETS.heroBg}
        alt="SV FITCOUPLE MDU grand fitness, nutrition, and transformation wellness background"
        loading="eager"
        decoding="async"
        decorative
        className="absolute inset-0 w-full h-full object-cover opacity-65 animate-grand-bg"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/80 to-obsidian/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-champagne/20 blur-3xl animate-golden-shimmer"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 min-w-0">
          <div className="animate-hero-in self-start rounded-full border border-champagne/40 bg-obsidian-card/85 backdrop-blur-sm px-3.5 sm:px-4 py-1.5 shadow-sm max-w-full">
            <span className="font-label text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.18em] text-champagne break-words">
              {content.kicker}
            </span>
          </div>

          <h1 className="animate-hero-in animate-hero-delay-1 font-brand text-[clamp(1.75rem,6vw,3.6rem)] leading-[1.14] font-black tracking-[0.02em] text-ivory text-balance break-words drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            {content.titleStart}{' '}
            <span className="block sm:inline font-editorial italic font-extrabold bg-gradient-to-r from-pure-white via-champagne-soft to-champagne bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(229,199,107,0.35)]">
              {content.titleItalic}
            </span>{' '}
            {content.titleEnd}
          </h1>

          <div className="animate-hero-in animate-hero-delay-2 flex flex-col gap-4 max-w-xl border border-champagne/25 bg-obsidian-card/45 rounded-lg px-4 sm:px-5 py-3.5 sm:py-4 backdrop-blur-sm">
            <p className="font-display text-[15px] sm:text-[18px] md:text-[20px] font-semibold text-ivory/95 text-pretty leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <div className="animate-hero-in animate-hero-delay-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-champagne via-champagne-soft to-champagne text-obsidian px-5 sm:px-7 py-3.5 sm:py-4 min-h-[48px] font-label text-[13px] sm:text-[14px] font-extrabold tracking-wide text-center leading-snug shadow-[0_8px_28px_rgba(229,199,107,0.32)] transition-all duration-150 hover:brightness-105 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <span>{content.primaryCta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#programmes"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('programmes');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian-card/85 backdrop-blur-sm text-ivory border-2 border-champagne/60 px-5 sm:px-7 py-3.5 sm:py-4 min-h-[48px] font-label text-[13px] sm:text-[14px] font-bold tracking-wide text-center leading-snug transition-all duration-150 hover:border-champagne hover:text-champagne hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <span>{content.secondaryCta}</span>
            </a>
          </div>

          <p className="animate-hero-in animate-hero-delay-3 font-editorial italic text-[15px] sm:text-[16px] font-semibold text-champagne-soft flex items-start sm:items-center gap-2 pt-1">
            <Flower2 className="w-5 h-5 text-champagne shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>{content.footnote}</span>
          </p>
        </div>

        {/* Right Portrait of Seetha & Vinoth */}
        <div className="lg:col-span-5 relative animate-hero-in animate-hero-delay-2 max-w-md mx-auto lg:max-w-none w-full">
          <div className="relative rounded-2xl overflow-hidden border border-champagne/40 bg-obsidian-card aspect-[3/4] shadow-2xl">
            <SafeImage
              src={ASSETS.heroPortrait}
              alt="Seetha and Vinoth, Personal Wellness Coaches at SV FITCOUPLE MDU"
              loading="eager"
              decoding="async"
              fallbackLabel="Seetha & Vinoth"
              className="w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian/90 to-transparent"
            />
          </div>

          {/* Floating Luxury Coach Card */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 lg:-bottom-5 lg:-left-6 bg-obsidian-card rounded-xl border border-champagne/50 p-5 sm:p-6 max-w-xs w-full sm:w-auto shadow-xl animate-float-slow animate-glow-pulse">
            <div className="mb-1">
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne">
                {content.coachKicker}
              </span>
            </div>
            <p className="font-headline text-[19px] sm:text-[20px] font-bold text-ivory">
              {content.coachNames}
            </p>
            <p className="font-body text-[14px] text-muted-light">{content.coachNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
