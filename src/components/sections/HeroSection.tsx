import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { HeroData, PersonalInfo } from '../../data/portfolioData';
import { IceCubeIcon, LemonSliceIcon, WaterDropIcon } from '../BotanicalIcons';
import { LemonDisplayAccent } from '../LemonDisplayAccent';

interface HeroSectionProps {
  hero: HeroData;
  personal: PersonalInfo;
}

export function HeroSection({ hero, personal }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const heroImageUrl = `${import.meta.env.BASE_URL}images/hero-lemonade.jpg`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 7,
      rotateY: (x - 0.5) * 7,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <section
      id="mo-dau"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial magazine display accent */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-6 sm:mb-8"
        >
          <LemonDisplayAccent />
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Main editorial card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_14px_40px_-16px_rgba(36,51,27,0.09)] sm:p-10 lg:col-span-7 lg:p-12"
          >
            {/* Subtle corner botanical watermark */}
            <LemonSliceIcon className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 text-lemon/40" />

            <span className="inline-flex items-center gap-2 rounded-full bg-lemon px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-ink">
              {hero.badge}
            </span>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-3xl font-semibold leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]"
            >
              {hero.headline}
            </h1>

            {/* Student info block with deep citrus green left border */}
            <div className="mt-7 border-l-[3px] border-citrus pl-4 sm:pl-5">
              <p className="font-display text-lg font-semibold tracking-wide text-ink sm:text-xl">
                {personal.fullName.toUpperCase()}
              </p>
              <p className="mt-1 text-sm font-medium text-ink-muted sm:text-base">
                Sinh viên {personal.major.replace(/^Ngành\s+/i, 'ngành ')}
              </p>
              <p className="text-sm text-ink-muted sm:text-base">
                {personal.universityShort}
              </p>
              <p className="mt-1 text-sm font-semibold text-citrus">
                MSSV: {personal.studentId}
              </p>
            </div>

            {/* Dashed pastel yellow divider */}
            <hr className="my-7 border-0 border-t border-dashed border-[#E6D568]" />

            {/* Bilingual italic quote */}
            <figure className="max-w-prose">
              <blockquote className="font-display text-base italic leading-relaxed text-ink sm:text-lg">
                &ldquo;{hero.quote.en}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-sm italic leading-relaxed text-ink-muted">
                (Tạm dịch: {hero.quote.vi})
              </figcaption>
            </figure>
          </motion.div>

          {/* Right column: Summer lemonade editorial photo frame */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            {/* Subtle decorative glass ice-cube & droplet accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -left-4 z-10 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/65 text-citrus shadow-sm backdrop-blur-md sm:flex"
            >
              <IceCubeIcon className="h-6 w-6" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 top-10 z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-lemon/80 bg-cream/85 text-citrus shadow-xs backdrop-blur-sm sm:flex"
            >
              <WaterDropIcon className="h-4.5 w-4.5" />
            </div>

            {/* Interactive 3D tilt frame */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 900 }}
              className="relative"
            >
              <div
                style={
                  prefersReduced
                    ? undefined
                    : {
                        transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                        transition: isHovered
                          ? 'transform 120ms ease-out'
                          : 'transform 450ms ease-out',
                      }
                }
                className="relative overflow-hidden rounded-3xl border-[6px] border-white/90 bg-white shadow-[0_24px_54px_-18px_rgba(120,155,85,0.28)] ring-1 ring-mint/60"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src={heroImageUrl}
                    alt={hero.heroImageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>

                {/* Soft sunlight glare reflection on hover */}
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: isHovered ? 0.55 : 0,
                      background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 253, 244, 0.55) 0%, rgba(247, 233, 107, 0.14) 35%, transparent 70%)`,
                    }}
                  />
                )}

                {/* Bottom green name tag as specified in mo-ta.docx */}
                <div className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-2 rounded-full bg-citrus px-4 py-1.5 text-sm font-medium text-white shadow-md">
                  <LemonSliceIcon className="h-4 w-4 text-lemon" />
                  <span className="font-display tracking-wide">
                    {hero.illustrationTag}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
