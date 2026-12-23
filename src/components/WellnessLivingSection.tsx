import {
  Activity,
  Apple,
  Baby,
  Brain,
  Eye,
  Flower2,
  Footprints,
  Heart,
  Leaf,
  Scale,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
} from 'lucide-react';
import { ASSETS, type LivingItem, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface WellnessLivingSectionProps {
  content: SiteContent['living'];
}

function LivingIcon({ icon, index }: { icon: LivingItem['icon']; index: number }) {
  const cls = `w-6 h-6 shrink-0 ${index % 2 === 0 ? 'text-emerald-deep' : 'text-leaf-deep'}`;
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'apple':
      return <Apple className={cls} aria-hidden="true" />;
    case 'baby':
      return <Baby className={cls} aria-hidden="true" />;
    case 'footprints':
      return <Footprints className={cls} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
  }
}

export function WellnessLivingSection({ content }: WellnessLivingSectionProps) {
  return (
    <section className="relative bg-leaf-bg text-obsidian py-14 sm:py-16 md:py-24 border-y border-leaf-border overflow-hidden">
      <SafeImage
        src={ASSETS.leafBg}
        alt="Fresh leaf green wellness and nutrition symbols background"
        decorative
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#74C043]/65 via-[#68B439]/55 to-[#579E2E]/70"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col gap-10 sm:gap-12">
        <div className="max-w-4xl flex flex-col gap-3.5 sm:gap-4">
          <span className="font-label text-[12px] sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-emerald-deep">
            {content.kicker}
          </span>
          <h2 className="font-headline text-[clamp(1.5rem,3.6vw,2.6rem)] leading-[1.18] font-extrabold text-obsidian text-balance break-words">
            {content.heading}
          </h2>
          <p className="font-body text-[15px] sm:text-[18px] leading-[1.6] font-bold text-obsidian text-pretty">
            {content.description}
          </p>
        </div>

        {/* 13 lifestyle cards + 1 statement card: 14 rows on mobile, 7x2 balanced on tablet, 5x3 balanced on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {content.items.map((item, idx) => (
            <div
              key={item.title}
              className="lift-card bg-gradient-to-br from-[#F2FBEB]/95 via-[#E4F5D7]/92 to-[#D4EEBF]/95 backdrop-blur-sm rounded-xl border-2 border-[#3E841D]/35 hover:border-emerald-deep p-5 sm:p-6 flex items-center gap-4 shadow-md min-w-0"
            >
              <LivingIcon icon={item.icon} index={idx} />
              <span className="font-headline text-[18px] sm:text-[20px] font-extrabold text-obsidian break-words">
                {item.title}
              </span>
            </div>
          ))}

          <div className="sm:col-span-1 lg:col-span-2 bg-obsidian text-ivory border-2 border-[#3E841D]/50 rounded-xl p-5 sm:p-6 flex items-start sm:items-center gap-4 shadow-lg min-w-0">
            <Flower2 className="w-6 h-6 sm:w-7 sm:h-7 text-champagne shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <p className="font-headline text-[17px] sm:text-[20px] md:text-[22px] leading-[1.4] font-extrabold text-pretty break-words">
              {content.statement}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
