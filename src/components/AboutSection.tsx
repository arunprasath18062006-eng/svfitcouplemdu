import { ArrowRight, User } from 'lucide-react';
import { ASSETS, type NavSectionId, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  content: SiteContent['about'];
  onNavigate: (id: NavSectionId) => void;
}

export function AboutSection({ content, onNavigate }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-[var(--header-height)] relative bg-sage-light text-charcoal py-14 sm:py-16 md:py-24 overflow-hidden"
    >
      <SafeImage
        src={ASSETS.aboutBg}
        alt="Healthy Lifestyle fitness and nutrition background"
        decorative
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-sage-light/70 via-sage-light/55 to-[#D6EBDC]/60"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Portrait */}
        <div className="lg:col-span-5 max-w-md mx-auto lg:max-w-none w-full">
          <div className="rounded-2xl overflow-hidden border-2 border-emerald-deep/25 bg-pure-white aspect-[3/4] shadow-2xl">
            <SafeImage
              src={ASSETS.aboutPortrait}
              alt="Personal Wellness Coaches Seetha and Vinoth at SV FITCOUPLE MDU"
              fallbackLabel="Seetha & Vinoth"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right Editorial Story */}
        <div className="lg:col-span-7 min-w-0 flex flex-col gap-5 sm:gap-6 bg-sage-light/85 backdrop-blur-sm rounded-2xl p-5 sm:p-6 md:p-8 border border-sage-border/70 shadow-sm">
          <span className="font-label text-[12px] sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-emerald-deep">
            {content.kicker}
          </span>
          <h2 className="font-headline text-[clamp(1.5rem,3.6vw,2.6rem)] leading-[1.18] font-extrabold text-charcoal text-balance break-words">
            {content.heading}
          </h2>

          <div className="flex flex-col gap-3.5 sm:gap-4 w-full">
            <p className="font-body text-[15px] sm:text-[17px] leading-[1.6] font-semibold text-charcoal text-pretty">
              {content.p1Start}
              <strong className="font-extrabold text-emerald-deep">{content.p1Bold}</strong>
              {content.p1End}
            </p>
            <p className="font-body text-[15px] sm:text-[17px] leading-[1.6] font-semibold text-charcoal text-pretty">
              {content.p2Start}
              <strong className="font-extrabold text-emerald-deep">{content.p2Bold}</strong>
              {content.p2End}
            </p>
            <p className="font-body text-[15px] sm:text-[17px] leading-[1.6] font-semibold text-charcoal text-pretty">
              {content.p3}
            </p>
            <p className="font-body text-[15px] sm:text-[17px] leading-[1.6] font-semibold text-charcoal text-pretty">
              {content.p4}
            </p>
          </div>

          <blockquote className="bg-pure-white/90 rounded-xl border-2 border-emerald-deep/25 p-5 sm:p-6 shadow-sm">
            <p className="font-headline text-[18px] sm:text-[20px] md:text-[22px] leading-[1.4] font-extrabold text-emerald-deep text-pretty break-words">
              {content.quote}
            </p>
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {content.coaches.map((coach) => (
              <div
                key={coach.name}
                className="bg-pure-white/95 rounded-xl border border-sage-border p-4 flex items-center gap-3.5 sm:gap-4 shadow-sm min-w-0"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-deep text-champagne flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-[18px] sm:text-[20px] font-extrabold text-charcoal break-words">
                    {coach.name}
                  </p>
                  <p className="font-body text-[14px] sm:text-[15px] font-bold text-emerald-deep break-words">
                    {coach.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <a
              href="#coaching"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('coaching');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep text-ivory px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] font-label text-[13px] sm:text-[14px] font-bold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-all duration-150 hover:bg-emerald-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-deep"
            >
              <span>{content.cta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
