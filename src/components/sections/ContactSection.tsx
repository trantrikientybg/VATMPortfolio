import { ArrowUpRight, Mail } from 'lucide-react';
import type { ContactData, PersonalInfo } from '../../data/portfolioData';
import { FloatingCitrus } from '../FloatingCitrusLayer';
import { SectionStickers } from '../SummerStickersLayer';
import { LemonGrainient } from '../ui/LemonGrainient';
import { Magnet } from '../ui/Magnet';
import { OrganicSectionDivider } from '../ui/OrganicSectionDivider';

interface ContactSectionProps {
  contact: ContactData;
  personal: PersonalInfo;
}

export function ContactSection({ contact, personal }: ContactSectionProps) {
  return (
    <footer
      id="lien-he"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden text-sunlight"
      style={{
        background:
          'linear-gradient(135deg, #1D4520 0%, #3E7531 56%, #6A9B40 100%)',
      }}
    >
      {/* WebGL2 silky OKLab orchard-to-citron gradient backdrop */}
      <LemonGrainient
        colors={['#1D4520', '#2E5D28', '#3E7531', '#6A9B40', '#C9D65B']}
        angle={135}
        speed={0.45}
        flow={0.65}
        scale={1.2}
        softness={0.9}
        silk={0.25}
        grainAmount={0.045}
        grainSize={1.2}
        grainAnimated={false}
        interactive={true}
        stir={0.7}
        clickSwirl={true}
        lightMode={false}
        dpr={1.5}
        className="z-0"
      />

      {/* Seamless top organic wave carving WebGL2 LemonGrainient with #F8FCF5 */}
      <OrganicSectionDivider
        position="top"
        fill="#F8FCF5"
        variant="sway"
        className="absolute inset-x-0 top-0 z-[6] -mt-px"
      />

      {/* Top-right sunlit lemon garden glow (#F7E96B/35) + water caustics shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
      >
        <div
          className="caustic-shimmer absolute -top-28 -right-20 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(247, 233, 107, 0.32) 0%, rgba(249, 236, 104, 0.10) 52%, transparent 74%)',
          }}
        />
        {/* Gentle deep-orchard contrast veil behind center copy for crisp WCAG AA legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 76% at 50% 48%, rgba(18, 46, 20, 0.50) 0%, rgba(18, 46, 20, 0.18) 68%, transparent 100%)',
          }}
        />
      </div>

      <SectionStickers section="contact" />

      {/* Framing HD Lemon Splash (left) & HD Ice Cube (right) in safe outer margins */}
      <FloatingCitrus
        asset="lemon-splash.png"
        yRange={[18, -18]}
        rotateRange={[-5, 7]}
        className="absolute bottom-16 left-5 z-[5] hidden w-28 opacity-92 lg:block xl:bottom-20 xl:left-12 xl:w-36"
        imgClassName="drop-shadow-[0_22px_34px_rgba(16,42,18,0.34)]"
      />
      <FloatingCitrus
        asset="ice-cube.png"
        yRange={[22, -26]}
        rotateRange={[10, -10]}
        className="absolute top-12 right-6 z-[5] hidden w-24 opacity-85 lg:block xl:right-14 xl:w-28"
        imgClassName="drop-shadow-[0_20px_30px_rgba(16,42,18,0.30)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 pb-24 text-center sm:pt-36 sm:pb-32 lg:px-8">
        <span className="tabular-index text-[11px] font-medium tracking-[0.2em] text-citron uppercase">
          05 / LIÊN HỆ
        </span>

        {/* Bilingual quote */}
        <figure className="mx-auto mt-8 max-w-2xl">
          <blockquote className="font-display text-lg font-light italic leading-relaxed text-white/95 sm:text-xl">
            &ldquo;{contact.quote.en}&rdquo;
          </blockquote>
          <figcaption className="mt-2.5 text-sm text-white/88">
            Tạm dịch: {contact.quote.vi}
          </figcaption>
        </figure>

        {/* Monumental Editorial Serif Heading */}
        <h2
          id="contact-heading"
          className="mt-12 font-display text-5xl font-light tracking-[-0.02em] text-white sm:text-6xl md:text-7xl"
        >
          {contact.heading}
        </h2>

        {/* Magnetic Minimalist Contact Links */}
        <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
          <Magnet padding={40} magnetStrength={4.5} maxOffset={5}>
            <a
              href={`mailto:${contact.email}`}
              className="group relative inline-flex items-center gap-2.5 pb-1.5 text-sm font-normal tracking-[0.02em] text-white transition-colors hover:text-citron sm:text-base"
            >
              <Mail className="h-4 w-4 text-citron" strokeWidth={1.4} />
              <span>{contact.email}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-white/55 transition-colors duration-200 group-hover:bg-citron"
              />
            </a>
          </Magnet>

          <Magnet padding={40} magnetStrength={4.5} maxOffset={5}>
            <a
              href={contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 pb-1.5 text-sm font-normal tracking-[0.02em] text-white transition-colors hover:text-citron sm:text-base"
            >
              <span>{contact.facebookLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 text-citron transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.4}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-white/55 transition-colors duration-200 group-hover:bg-citron"
              />
            </a>
          </Magnet>
        </div>

        {/* Core message */}
        <p className="mt-14 font-display text-sm font-light tracking-wide text-citron sm:text-base">
          &ldquo;{personal.coreMessage.en} – {personal.coreMessage.vi}&rdquo;
        </p>

        {/* Refined footer line */}
        <div className="mx-auto mt-12 max-w-2xl border-t border-white/25 pt-7">
          <p className="tabular-index text-xs leading-relaxed text-white/86">
            {contact.footerLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
