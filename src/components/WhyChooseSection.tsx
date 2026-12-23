import { BarChart3, Footprints, Users, Utensils } from 'lucide-react';
import type { SiteContent, WhyChooseItem } from '../data/content';

interface WhyChooseSectionProps {
  content: SiteContent['whyChoose'];
}

function WhyIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const cls = 'w-6 h-6';
  switch (icon) {
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'footprints':
      return <Footprints className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseSection({ content }: WhyChooseSectionProps) {
  return (
    <section className="bg-ivory-warm py-14 sm:py-16 md:py-24 border-t border-ivory-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col gap-10 sm:gap-12">
        <div className="max-w-4xl flex flex-col gap-3.5 sm:gap-4">
          <h2 className="font-headline text-[clamp(1.5rem,3.6vw,2.6rem)] leading-[1.18] font-extrabold text-obsidian text-balance break-words">
            {content.heading}
          </h2>
          <p className="font-body text-[15px] sm:text-[18px] leading-[1.6] font-bold text-charcoal text-pretty">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {content.items.map((item) => (
            <article
              key={item.title}
              className="lift-card h-full bg-pure-white rounded-xl border border-ivory-border p-6 sm:p-8 flex flex-col gap-4 min-w-0"
            >
              <div
                className={`w-12 h-12 rounded-lg text-champagne flex items-center justify-center shrink-0 ${
                  item.dark ? 'bg-obsidian' : 'bg-emerald-deep'
                }`}
              >
                <WhyIcon icon={item.icon} />
              </div>
              <h3 className="font-headline text-[18px] sm:text-[19px] leading-[1.35] font-extrabold text-obsidian break-words">
                {item.title}
              </h3>
              <p className="font-body text-[15px] sm:text-[16px] leading-[1.55] font-bold text-charcoal">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
