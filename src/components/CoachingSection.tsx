import { Flower2 } from 'lucide-react';
import { ASSETS, type NavSectionId, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface CoachingSectionProps {
  content: SiteContent['coaching'];
  onNavigate: (id: NavSectionId) => void;
}

export function CoachingSection({ content, onNavigate }: CoachingSectionProps) {
  const firstTwo = content.cards.slice(0, 2);
  const lastTwo = content.cards.slice(2, 4);

  return (
    <section
      id="coaching"
      className="scroll-mt-[var(--header-height)] relative bg-coaching-bg text-ivory py-14 sm:py-16 md:py-24 overflow-hidden"
    >
      <SafeImage
        src={ASSETS.mandalaBg}
        alt="Royal golden mandala framed by tropical green leaves background"
        decorative
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1D3B16]/75 via-[#381A0E]/65 to-[#1D3B16]/80"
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

        {/* Row 1: Image Left, Cards 01 & 02 Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border-2 border-champagne/40 aspect-[4/3] shadow-xl bg-obsidian-card">
            <SafeImage
              src={ASSETS.coachCounselling}
              alt={content.img1Alt}
              fallbackLabel="Personal Wellness Counselling"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 min-w-0">
            {firstTwo.map((card) => (
              <article
                key={card.label}
                className="lift-card bg-pure-white/95 backdrop-blur-sm rounded-xl border-2 border-champagne/40 p-6 sm:p-8 flex flex-col gap-2 shadow-lg min-w-0"
              >
                <span
                  className={`font-label text-[12px] sm:text-[13px] font-extrabold tabular-nums break-words ${
                    card.tone === 'gold' ? 'text-champagne-dark' : 'text-emerald-deep'
                  }`}
                >
                  {card.label}
                </span>
                <h3 className="font-headline text-[20px] sm:text-[22px] font-extrabold text-obsidian break-words">
                  {card.title}
                </h3>
                <p className="font-body text-[15px] sm:text-[17px] leading-[1.55] font-bold text-charcoal text-pretty">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Row 2: Cards 03 & 04 Left, Portrait Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-5 sm:gap-6 min-w-0">
            {lastTwo.map((card) => (
              <article
                key={card.label}
                className="lift-card bg-pure-white/95 backdrop-blur-sm rounded-xl border-2 border-champagne/40 p-6 sm:p-8 flex flex-col gap-2 shadow-lg min-w-0"
              >
                <span
                  className={`font-label text-[12px] sm:text-[13px] font-extrabold tabular-nums break-words ${
                    card.tone === 'gold' ? 'text-champagne-dark' : 'text-emerald-deep'
                  }`}
                >
                  {card.label}
                </span>
                <h3 className="font-headline text-[20px] sm:text-[22px] font-extrabold text-obsidian break-words">
                  {card.title}
                </h3>
                <p className="font-body text-[15px] sm:text-[17px] leading-[1.55] font-bold text-charcoal text-pretty">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 rounded-2xl overflow-hidden border-2 border-champagne/40 aspect-[3/4] max-w-md lg:max-w-lg mx-auto w-full shadow-xl bg-pure-white">
            <SafeImage
              src={ASSETS.coachLifestyle}
              alt={content.img2Alt}
              fallbackLabel="Seetha & Vinoth"
              className="w-full h-full object-contain object-center"
            />
          </div>
        </div>

        {/* Closing Quote CTA Banner */}
        <div className="bg-[#162D18]/95 text-ivory rounded-2xl border-2 border-champagne/60 p-6 sm:p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <p className="font-headline text-[19px] sm:text-[22px] md:text-[24px] font-bold text-ivory text-pretty">
            {content.quote}
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 shrink-0 rounded-full bg-champagne text-obsidian px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] font-label text-[13px] sm:text-[14px] font-bold text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-all duration-150 hover:bg-champagne-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <Flower2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{content.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
