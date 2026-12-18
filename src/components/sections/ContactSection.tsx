import { ArrowUpRight, Mail } from 'lucide-react';
import type { ContactData, PersonalInfo } from '../../data/portfolioData';
import {
  IceCubeIcon,
  LemonSliceIcon,
  LemonadeGlassIcon,
  MintLeafIcon,
  WaterDropIcon,
} from '../BotanicalIcons';

interface ContactSectionProps {
  contact: ContactData;
  personal: PersonalInfo;
}

export function ContactSection({ contact, personal }: ContactSectionProps) {
  return (
    <footer
      id="lien-he"
      aria-labelledby="contact-heading"
      className="relative mt-10 scroll-mt-24 overflow-hidden text-white"
      style={{
        background:
          'linear-gradient(135deg, #3D5B27 0%, #587A3B 42%, #789B55 74%, #C8CE54 93%, #F7E96B 100%)',
      }}
    >
      {/* Subtle deep-green radial scrim behind centered content to ensure WCAG AA contrast for white text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 78% at 50% 48%, rgba(36, 51, 27, 0.34) 0%, rgba(36, 51, 27, 0.12) 65%, transparent 100%)',
        }}
      />

      {/* Decorative botanical summer elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <LemonSliceIcon className="botanical-float-slow absolute -top-8 left-[5%] h-32 w-32 text-lemon/25" />
        <LemonadeGlassIcon className="botanical-float absolute right-[6%] bottom-10 hidden h-28 w-24 text-white/25 md:block" />
        <MintLeafIcon className="botanical-float-slow absolute bottom-12 left-[8%] hidden h-20 w-20 -rotate-12 text-mint/30 sm:block" />
        <IceCubeIcon className="absolute top-12 right-[12%] h-10 w-10 rotate-12 text-white/25" />
        <IceCubeIcon className="absolute bottom-28 right-[18%] hidden h-7 w-7 -rotate-6 text-white/20 sm:block" />

        {/* Gently drifting water droplets */}
        <WaterDropIcon className="droplet-drift absolute top-[26%] left-[18%] h-4.5 w-4.5 text-white/35" />
        <WaterDropIcon className="droplet-drift-delayed absolute top-[34%] right-[20%] h-4 w-4 text-lemon/50" />
        <WaterDropIcon className="droplet-drift absolute bottom-[30%] left-[24%] h-3.5 w-3.5 text-white/30" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        {/* Bilingual quote */}
        <figure className="mx-auto max-w-2xl">
          <blockquote className="font-display text-lg italic leading-relaxed text-white sm:text-xl">
            &ldquo;{contact.quote.en}&rdquo;
          </blockquote>
          <figcaption className="mt-2 text-sm italic text-white/85 sm:text-base">
            (Tạm dịch: {contact.quote.vi})
          </figcaption>
        </figure>

        {/* Large white serif heading */}
        <h2
          id="contact-heading"
          className="mt-9 font-display text-4xl font-semibold tracking-[0.08em] text-white sm:text-5xl lg:text-6xl"
        >
          {contact.heading}
        </h2>

        {/* Contact links */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-all duration-200 hover:border-lemon hover:bg-lemon hover:text-ink sm:text-base"
          >
            <Mail className="h-4.5 w-4.5 shrink-0" strokeWidth={1.5} />
            <span className="underline decoration-white/75 underline-offset-4 group-hover:decoration-ink">
              Gmail: {contact.email}
            </span>
          </a>

          <a
            href={contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-all duration-200 hover:border-lemon hover:bg-lemon hover:text-ink sm:text-base"
          >
            <span className="underline decoration-white/75 underline-offset-4 group-hover:decoration-ink">
              Facebook: {contact.facebookLabel}
            </span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>

        {/* Core portfolio message */}
        <p className="mt-10 font-display text-sm tracking-wide text-lemon sm:text-base">
          &ldquo;{personal.coreMessage.en} – {personal.coreMessage.vi}&rdquo;
        </p>

        {/* Divider & footer line */}
        <div className="mx-auto mt-10 max-w-2xl border-t border-white/25 pt-6">
          <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
            {contact.footerLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
