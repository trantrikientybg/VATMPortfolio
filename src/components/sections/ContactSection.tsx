import { ArrowUpRight, Mail } from 'lucide-react';
import type { ContactData, PersonalInfo } from '../../data/portfolioData';
import { Magnet } from '../ui/Magnet';

interface ContactSectionProps {
  contact: ContactData;
  personal: PersonalInfo;
}

export function ContactSection({ contact, personal }: ContactSectionProps) {
  return (
    <footer
      id="lien-he"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden text-paper"
      style={{
        background: 'linear-gradient(160deg, #141A12 0%, #1C2617 100%)',
      }}
    >
      {/* Whisper-soft sunlit citron corner glow (opacity 0.08) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(233, 216, 82, 0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center sm:py-32 lg:px-8">
        <span className="tabular-index text-[11px] tracking-[0.2em] text-citron/85 uppercase">
          05 / LIÊN HỆ
        </span>

        {/* Bilingual quote */}
        <figure className="mx-auto mt-8 max-w-2xl">
          <blockquote className="font-display text-lg font-light italic leading-relaxed text-paper/85 sm:text-xl">
            &ldquo;{contact.quote.en}&rdquo;
          </blockquote>
          <figcaption className="mt-2.5 text-sm text-paper/60">
            Tạm dịch: {contact.quote.vi}
          </figcaption>
        </figure>

        {/* Monumental Editorial Serif Heading */}
        <h2
          id="contact-heading"
          className="mt-12 font-display text-5xl font-light tracking-[-0.02em] text-paper sm:text-6xl md:text-7xl"
        >
          {contact.heading}
        </h2>

        {/* Magnetic Minimalist Contact Links */}
        <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
          <Magnet padding={40} magnetStrength={4.5} maxOffset={5}>
            <a
              href={`mailto:${contact.email}`}
              className="group relative inline-flex items-center gap-2.5 pb-1.5 text-sm font-normal tracking-[0.02em] text-paper transition-colors hover:text-citron sm:text-base"
            >
              <Mail className="h-4 w-4 text-citron/80" strokeWidth={1.35} />
              <span>{contact.email}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-paper/35 transition-colors duration-200 group-hover:bg-citron"
              />
            </a>
          </Magnet>

          <Magnet padding={40} magnetStrength={4.5} maxOffset={5}>
            <a
              href={contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 pb-1.5 text-sm font-normal tracking-[0.02em] text-paper transition-colors hover:text-citron sm:text-base"
            >
              <span>{contact.facebookLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 text-citron/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.35}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-paper/35 transition-colors duration-200 group-hover:bg-citron"
              />
            </a>
          </Magnet>
        </div>

        {/* Core message */}
        <p className="mt-14 font-display text-sm font-light tracking-wide text-citron/90 sm:text-base">
          &ldquo;{personal.coreMessage.en} – {personal.coreMessage.vi}&rdquo;
        </p>

        {/* Refined footer line */}
        <div className="mx-auto mt-12 max-w-2xl border-t border-white/15 pt-7">
          <p className="tabular-index text-xs leading-relaxed text-paper/55">
            {contact.footerLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
