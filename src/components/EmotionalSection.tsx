import { ASSETS, type SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface EmotionalSectionProps {
  content: SiteContent['emotional'];
}

export function EmotionalSection({ content }: EmotionalSectionProps) {
  return (
    <section className="relative min-h-[420px] sm:min-h-[500px] md:min-h-[540px] flex items-center py-16 sm:py-24 overflow-hidden bg-obsidian">
      <SafeImage
        src={ASSETS.lifestyleEmotional}
        alt={content.imageAlt}
        decorative
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-obsidian/75" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 md:px-12 text-center flex flex-col items-center gap-5 sm:gap-6 text-ivory">
        <h2 className="font-display text-[clamp(1.6rem,4vw,2.75rem)] leading-[1.18] font-bold text-ivory text-balance break-words">
          {content.heading}
        </h2>
        <p className="font-headline text-[22px] sm:text-[26px] md:text-[28px] font-bold text-champagne">
          {content.subheading}
        </p>
        <p className="font-body text-[15px] sm:text-[18px] leading-[1.65] text-ivory max-w-2xl text-pretty">
          {content.body}
        </p>
        <div className="pt-2 flex flex-col items-center gap-1">
          <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-wider text-champagne">
            {content.brand}
          </span>
          <span className="font-body text-[14px] text-muted-light">
            {content.tagline}
          </span>
        </div>
      </div>
    </section>
  );
}
