import { CONTACT, type NavItem, type NavSectionId, type SiteContent } from '../data/content';

interface FooterProps {
  content: SiteContent['footer'];
  nav: NavItem[];
  onNavigate: (id: NavSectionId) => void;
}

export function Footer({ content, nav, onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-obsidian text-ivory border-t border-champagne/30 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col gap-10 sm:gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
            <div className="flex flex-col gap-1">
              <span className="font-brand text-[22px] sm:text-[26px] lg:text-[32px] font-extrabold text-champagne tracking-wide break-words">
                SV FITCOUPLE MDU
              </span>
              <span className="font-body text-[15px] sm:text-[16px] lg:text-[18px] font-bold text-ivory">
                {content.brandTagline}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-[19px] sm:text-[20px] lg:text-[22px] font-extrabold text-ivory">
                {content.coachNames}
              </span>
              <span className="font-body text-[15px] sm:text-[16px] font-bold text-ivory/85">
                {content.coachRole}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4 min-w-0">
            <h3 className="font-label text-[13px] font-extrabold uppercase tracking-[0.14em] text-champagne">
              {content.quickLinksTitle}
            </h3>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-2"
            >
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="inline-flex items-center py-1 font-body text-[14px] sm:text-[16px] font-bold text-ivory hover:text-champagne transition-colors duration-150 break-words"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-2 lg:col-span-3 flex flex-col gap-6 lg:items-end lg:text-right min-w-0">
            <div className="flex flex-col gap-1">
              <h3 className="font-label text-[13px] font-extrabold uppercase tracking-[0.14em] text-champagne">
                {content.followTitle}
              </h3>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex lg:justify-end items-center py-1 font-body text-[15px] sm:text-[16px] font-bold text-ivory hover:text-champagne transition-colors duration-150 break-all"
              >
                {content.instagramPrefix}: {CONTACT.instagramHandle}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-label text-[13px] font-extrabold uppercase tracking-[0.14em] text-champagne">
                {content.contactTitle}
              </h3>
              <div className="flex flex-wrap lg:justify-end gap-x-4 gap-y-1 tabular-nums">
                {CONTACT.phones.map((p) => (
                  <a
                    key={p.display}
                    href={p.href}
                    className="inline-flex items-center py-1 font-body text-[16px] sm:text-[17px] font-extrabold text-ivory hover:text-champagne transition-colors"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-obsidian-border pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="font-body text-[13px] sm:text-[15px] font-bold text-ivory/90">
              {content.copyright}
            </p>
            <p className="font-body text-[12px] sm:text-[13px] font-medium text-muted-light">
              {content.disclaimer}
            </p>
          </div>
          <p className="font-body text-[13px] sm:text-[15px] font-bold text-ivory/90 lg:text-right break-words">
            {content.creditPrefix}
            <span className="text-champagne font-extrabold">{content.creditName}</span>
            {content.creditSuffix}
          </p>
        </div>
      </div>
    </footer>
  );
}
