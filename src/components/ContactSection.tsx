import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT, type SiteContent } from '../data/content';

export interface SavedEnquiry {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sv_fitcouple_last_enquiry';

interface ContactSectionProps {
  content: SiteContent['contact'];
  selectedTopic: string;
  selectionTrigger: number;
  onTopicChange: (topic: string) => void;
}

function readSavedEnquiry(): SavedEnquiry | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedEnquiry>;
    if (!parsed.fullName || !parsed.phone || !parsed.topic) return null;
    return {
      fullName: parsed.fullName,
      phone: parsed.phone,
      email: parsed.email || '',
      preferredDate: parsed.preferredDate || '',
      topic: parsed.topic,
      message: parsed.message || '',
      submittedAt: parsed.submittedAt || '',
    };
  } catch {
    return null;
  }
}

export function ContactSection({
  content,
  selectedTopic,
  selectionTrigger,
  onTopicChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [errorField, setErrorField] = useState<'name' | 'phone' | 'email' | null>(null);
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(() => readSavedEnquiry());

  // Local YYYY-MM-DD for preventing past consultation dates
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  // Only clear saved confirmation when the user explicitly clicks a Programme card
  useEffect(() => {
    if (selectionTrigger > 0) {
      setSubmitted(null);
      setError('');
      setErrorField(null);
    }
  }, [selectionTrigger]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setErrorField(null);

    const cleanName = fullName.trim();
    const digits = phone.replace(/\D/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setError(content.form.invalidName);
      setErrorField('name');
      return;
    }

    if (digits.length < 10 || digits.length > 15) {
      setError(content.form.invalidPhone);
      setErrorField('phone');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError(content.form.invalidEmail);
      setErrorField('email');
      return;
    }

    const enquiry: SavedEnquiry = {
      fullName: cleanName,
      phone: phone.trim(),
      email: cleanEmail,
      preferredDate,
      topic: selectedTopic || content.form.topics[0].value,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiry));
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setSubmitted(enquiry);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setMessage('');
  };

  const handleNewEnquiry = () => {
    setSubmitted(null);
    setError('');
    setErrorField(null);
  };

  const buildWhatsappHref = (enquiry: SavedEnquiry) => {
    const lines = [
      'Hello SV FITCOUPLE MDU!',
      `Name: ${enquiry.fullName}`,
      `Phone: ${enquiry.phone}`,
      enquiry.email ? `Email: ${enquiry.email}` : '',
      enquiry.preferredDate ? `Preferred Date: ${enquiry.preferredDate}` : '',
      `Topic: ${enquiry.topic}`,
      enquiry.message ? `Message: ${enquiry.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-[var(--header-height)] bg-ivory py-14 sm:py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col gap-10 sm:gap-12">
        <div className="max-w-4xl flex flex-col gap-3.5 sm:gap-4">
          <span className="font-label text-[12px] sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-champagne-dark">
            {content.kicker}
          </span>
          <h2 className="font-headline text-[clamp(1.5rem,3.6vw,2.6rem)] leading-[1.18] font-extrabold text-obsidian text-balance break-words">
            {content.heading}
          </h2>
          <p className="font-body text-[15px] sm:text-[18px] leading-[1.6] font-bold text-charcoal text-pretty">
            {content.description}
          </p>
        </div>

        {/* Three Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          <article className="lift-card h-full bg-pure-white rounded-xl border border-ivory-border p-6 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
            <div className="flex flex-col gap-1.5">
              <div className="w-11 h-11 rounded-lg bg-emerald-deep text-champagne flex items-center justify-center mb-1 shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[20px] sm:text-[22px] font-extrabold text-obsidian">
                {content.callTitle}
              </h3>
              <p className="font-body text-[15px] sm:text-[16px] font-bold text-charcoal">
                {content.callDesc}
              </p>
            </div>
            <div className="flex flex-col gap-1.5 tabular-nums">
              {CONTACT.phones.map((p) => (
                <a
                  key={p.display}
                  href={p.href}
                  className="inline-flex items-center min-h-[36px] font-label text-[17px] font-extrabold text-emerald-deep hover:text-champagne-dark transition-colors"
                >
                  {p.display}
                </a>
              ))}
            </div>
          </article>

          <article className="lift-card h-full bg-pure-white rounded-xl border border-ivory-border p-6 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
            <div className="flex flex-col gap-1.5">
              <div className="w-11 h-11 rounded-lg bg-emerald-deep text-champagne flex items-center justify-center mb-1 shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[20px] sm:text-[22px] font-extrabold text-obsidian">
                {content.whatsappTitle}
              </h3>
              <p className="font-body text-[15px] sm:text-[16px] font-bold text-charcoal">
                {content.whatsappDesc}
              </p>
            </div>
            <div>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] font-label text-[16px] sm:text-[17px] font-extrabold text-emerald-deep hover:text-champagne-dark transition-colors"
              >
                <span>{content.whatsappCta}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="lift-card h-full md:col-span-2 lg:col-span-1 bg-pure-white rounded-xl border border-ivory-border p-6 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
            <div className="flex flex-col gap-1.5">
              <div className="w-11 h-11 rounded-lg bg-obsidian text-champagne flex items-center justify-center mb-1 shrink-0">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[20px] sm:text-[22px] font-extrabold text-obsidian">
                {content.followTitle}
              </h3>
              <p className="font-body text-[15px] sm:text-[16px] font-bold text-charcoal">
                {content.followDesc}
              </p>
            </div>
            <div>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] font-label text-[16px] sm:text-[17px] font-extrabold text-champagne-dark hover:text-emerald-deep transition-colors break-all"
              >
                <span>{CONTACT.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Full-Width Luxury Enquiry Form */}
        <div className="bg-pure-white rounded-2xl border-2 border-ivory-border p-5 sm:p-8 md:p-12 shadow-md">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 sm:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-[15px] sm:text-[16px] font-extrabold text-obsidian">
                  {content.form.fullNameLabel}
                </span>
                <input
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  required
                  aria-invalid={errorField === 'name'}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errorField === 'name') {
                      setError('');
                      setErrorField(null);
                    }
                  }}
                  placeholder={content.form.fullNamePlaceholder}
                  className="w-full min-w-0 rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 min-h-[48px] font-body text-[16px] font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep/30 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-[15px] sm:text-[16px] font-extrabold text-obsidian">
                  {content.form.phoneLabel}
                </span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  aria-invalid={errorField === 'phone'}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errorField === 'phone') {
                      setError('');
                      setErrorField(null);
                    }
                  }}
                  placeholder={content.form.phonePlaceholder}
                  className="w-full min-w-0 rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 min-h-[48px] font-body text-[16px] font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep/30 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-[15px] sm:text-[16px] font-extrabold text-obsidian">
                  {content.form.emailLabel}
                </span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  aria-invalid={errorField === 'email'}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorField === 'email') {
                      setError('');
                      setErrorField(null);
                    }
                  }}
                  placeholder={content.form.emailPlaceholder}
                  className="w-full min-w-0 rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 min-h-[48px] font-body text-[16px] font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep/30 focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-[15px] sm:text-[16px] font-extrabold text-obsidian">
                  {content.form.dateLabel}
                </span>
                <input
                  type="date"
                  name="preferredDate"
                  min={todayIso}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full min-w-0 max-w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 min-h-[48px] font-body text-[16px] font-bold text-obsidian focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep/30 focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 min-w-0">
              <span className="font-label text-[15px] sm:text-[16px] font-extrabold text-obsidian">
                {content.form.topicLabel}
              </span>
              <select
                name="topic"
                value={selectedTopic}
                onChange={(e) => onTopicChange(e.target.value)}
                className="w-full min-w-0 rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 min-h-[48px] font-body text-[16px] font-bold text-obsidian focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep/30 focus:outline-none"
              >
                {content.form.topics.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 min-w-0">
              <span className="font-label text-[15px] sm:text-[16px] font-extrabold text-obsidian">
                {content.form.messageLabel}
              </span>
              <textarea
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={content.form.messagePlaceholder}
                className="w-full min-w-0 rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-[16px] font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep/30 focus:outline-none resize-y"
              />
            </label>

            {error && (
              <p
                role="alert"
                className="text-[14px] font-bold text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-champagne px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] font-label text-[13px] sm:text-[14px] font-extrabold tracking-wide text-center leading-snug whitespace-normal sm:whitespace-nowrap transition-all duration-150 hover:bg-emerald-deep hover:text-ivory hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian shadow-md cursor-pointer"
              >
                {content.form.submitCta}
              </button>

              {submitted && (
                <div
                  role="status"
                  className="bg-ivory-warm text-emerald-deep rounded-xl border border-champagne-dark/40 p-4 sm:p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-1 min-w-0">
                      <p className="font-headline text-[16px] font-extrabold text-obsidian break-words">
                        {content.form.successTitle} · {submitted.fullName}
                      </p>
                      <p className="font-body text-[14px] sm:text-[15px] font-bold text-emerald-deep">
                        {content.form.successBody}
                      </p>
                      <p className="font-body text-[13px] font-semibold text-charcoal/80 break-words">
                        {submitted.topic}
                        {submitted.preferredDate ? ` · ${submitted.preferredDate}` : ''}
                        {submitted.phone ? ` · ${submitted.phone}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                    <a
                      href={buildWhatsappHref(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-deep text-ivory px-5 py-2.5 min-h-[44px] font-label text-[13px] font-bold text-center hover:bg-emerald-hover transition-colors whitespace-normal sm:whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{content.form.sendWhatsappCta}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleNewEnquiry}
                      className="inline-flex items-center justify-center rounded-full border border-emerald-deep/40 text-emerald-deep px-5 py-2.5 min-h-[44px] font-label text-[13px] font-bold text-center hover:bg-sage-light transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer"
                    >
                      {content.form.newEnquiryCta}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
