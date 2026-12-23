import { ArrowUpRight } from 'lucide-react';
import { ASSETS, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface ProgrammesSectionProps {
  content: SiteContent['programmes'];
  onSelectProgramme: (topicValue: string) => void;
}

export function ProgrammesSection({ content, onSelectProgramme }: ProgrammesSectionProps) {
  return (
    <section
      id="programmes"
      className="scroll-mt-[var(--header-height)] relative bg-forest-bg text-ivory py-14 sm:py-16 md:py-24 overflow-hidden"
    >
      <SafeImage
        src={ASSETS.forestBg}
        alt="Botanical green leaves and forest stone background"
        decorative
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#16381F]/70 via-[#1B4326]/55 to-[#122D1A]/75"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col gap-10 sm:gap-12">
        <div className="max-w-4xl flex flex-col gap-3.5 sm:gap-4">
          <span className="font-label text-[12px] sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-champagne">
            {content.kicker}
          </span>
          <h2 className="font-headline text-[clamp(1.5rem,3.6vw,2.6rem)] leading-[1.18] font-extrabold text-ivory text-balance break-words">
            {content.heading}
          </h2>
          <p className="font-body text-[15px] sm:text-[18px] leading-[1.6] font-bold text-champagne-soft text-pretty">
            {content.description}
          </p>
        </div>

        {/* 12 Wellness Programme Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {content.items.map((prog) => (
            <button
              key={prog.id}
              type="button"
              onClick={() => onSelectProgramme(prog.topicValue)}
              className="lift-card group text-left h-full w-full min-w-0 bg-pure-white rounded-xl border border-ivory-border hover:border-champagne-dark/50 overflow-hidden flex flex-col shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-ivory-warm">
                <SafeImage
                  src={prog.image}
                  alt={prog.alt}
                  fallbackLabel={prog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 sm:p-6 flex items-start justify-between gap-3 sm:gap-4 flex-1 w-full min-w-0">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <h3 className="font-headline text-[19px] sm:text-[22px] leading-[1.3] text-obsidian font-extrabold break-words">
                    {prog.title}
                  </h3>
                  <p className="font-body text-[14px] sm:text-[16px] leading-[1.55] text-charcoal font-bold">
                    {prog.description}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-emerald-deep shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
