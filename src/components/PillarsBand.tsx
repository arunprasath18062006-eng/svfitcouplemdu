import { Apple, Dumbbell, Sparkles } from 'lucide-react';
import type { PillarItem } from '../data/content';

interface PillarsBandProps {
  pillars: PillarItem[];
}

function PillarIcon({ icon }: { icon: PillarItem['icon'] }) {
  switch (icon) {
    case 'dumbbell':
      return <Dumbbell className="w-5 h-5" aria-hidden="true" />;
    case 'apple':
      return <Apple className="w-5 h-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
  }
}

export function PillarsBand({ pillars }: PillarsBandProps) {
  return (
    <section
      aria-label="Core Wellness Pillars"
      className="bg-emerald-deep text-ivory border-y border-champagne/30 py-7 sm:py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-champagne/25">
        {pillars.map((pillar, index) => (
          <div
            key={pillar.title}
            className={`flex items-start sm:items-center gap-4 min-w-0 ${
              index === 0
                ? 'pt-1 md:pt-0 md:pr-6'
                : index === 1
                ? 'pt-5 md:pt-0 md:px-6'
                : 'pt-5 md:pt-0 md:pl-6'
            }`}
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-obsidian-card border border-champagne/40 text-champagne flex items-center justify-center shrink-0">
              <PillarIcon icon={pillar.icon} />
            </div>
            <div className="min-w-0">
              <p className="font-headline text-[16px] sm:text-[17px] font-bold text-champagne tracking-wide break-words">
                {pillar.title}
              </p>
              <p className="font-body text-[14px] leading-snug text-ivory">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
