import {
  Accessibility,
  Bone,
  Droplets,
  Dumbbell,
  HeartPulse,
  Hourglass,
  PieChart,
  Ruler,
  Zap,
} from 'lucide-react';
import { ASSETS, type EvaluationItem, type NavSectionId, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface EvaluationSectionProps {
  content: SiteContent['evaluation'];
  onNavigate: (id: NavSectionId) => void;
}

function EvaluationIcon({ icon }: { icon: EvaluationItem['icon'] }) {
  const cls = 'w-6 h-6 sm:w-7 sm:h-7';
  switch (icon) {
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'accessibility':
      return <Accessibility className={cls} aria-hidden="true" />;
    case 'pieChart':
      return <PieChart className={cls} aria-hidden="true" />;
    case 'bone':
      return <Bone className={cls} aria-hidden="true" />;
    case 'dumbbell':
      return <Dumbbell className={cls} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'hourglass':
      return <Hourglass className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={cls} aria-hidden="true" />;
  }
}

export function EvaluationSection({ content, onNavigate }: EvaluationSectionProps) {
  return (
    <section
      id="evaluation"
      className="scroll-mt-[var(--header-height)] relative bg-leaf-bg text-obsidian py-14 sm:py-16 md:py-24 border-y border-leaf-border overflow-hidden"
    >
      <SafeImage
        src={ASSETS.leafBg}
        alt="Body composition and wellness symbols background"
        decorative
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#74C043]/60 via-[#68B439]/55 to-[#579E2E]/65"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col gap-10 sm:gap-12">
        <div className="max-w-3xl flex flex-col gap-3.5 sm:gap-4">
          <span className="font-label text-[12px] font-bold uppercase tracking-[0.14em] text-emerald-deep">
            {content.kicker}
          </span>
          <h2 className="font-headline text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.2] font-bold text-obsidian text-balance break-words">
            {content.heading}
          </h2>
          <p className="font-body text-[15px] sm:text-[16px] leading-[1.6] font-bold text-obsidian max-w-prose text-pretty">
            {content.description}
          </p>
        </div>

        {/* 9 Body Composition Cards — balanced across 1, 2, and 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {content.items.map((item, idx) => (
            <article
              key={item.number}
              className={`lift-card group relative overflow-hidden h-full bg-gradient-to-br from-[#F2FBEB]/95 via-[#E4F5D7]/92 to-[#D4EEBF]/95 backdrop-blur-sm rounded-2xl border-2 border-[#3E841D]/35 hover:border-emerald-deep p-6 sm:p-8 flex flex-col gap-4 shadow-lg min-w-0 ${
                idx === content.items.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#5CB83C] via-[#2E6F1A] to-[#5CB83C]"
              />
              <div className="flex items-center justify-between gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#3E841D] to-emerald-deep text-champagne-soft flex items-center justify-center shadow-md border border-[#5CB83C]/50 shrink-0">
                  <EvaluationIcon icon={item.icon} />
                </div>
                <span className="font-label text-[13px] font-extrabold text-emerald-deep tabular-nums">
                  {item.number}
                </span>
              </div>
              <div className="flex flex-col gap-1.5 min-w-0">
                <h3 className="font-headline text-[20px] sm:text-[22px] leading-[1.3] font-bold text-obsidian tracking-tight break-words">
                  {item.title}
                </h3>
                <p className="font-body text-[15px] sm:text-[16px] leading-[1.55] font-bold text-emerald-deep">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-champagne px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] font-label text-[13px] sm:text-[14px] font-bold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-all duration-150 hover:bg-emerald-deep hover:text-ivory hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian shadow-lg"
          >
            {content.cta}
          </a>
          <p className="font-body text-[13px] sm:text-[14px] font-bold text-obsidian">
            {content.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
