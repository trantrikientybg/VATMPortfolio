import { motion, useReducedMotion } from 'motion/react';
import type { HeroData, PersonalInfo } from '../../data/portfolioData';
import { BlurText } from '../ui/BlurText';
import { Highlighter } from '../ui/Highlighter';

interface HeroSectionProps {
  hero: HeroData;
  personal: PersonalInfo;
}

export function HeroSection({ hero, personal }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const heroImageUrl = `${import.meta.env.BASE_URL}images/hero-lemonade.jpg`;

  return (
    <section
      id="mo-dau"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 pt-22 pb-16 sm:pt-24 sm:pb-20 lg:flex lg:min-h-[calc(100vh-0.5rem)] lg:flex-col lg:justify-center lg:pt-20 lg:pb-14"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        {/* Top architectural index bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-y-2 border-y border-hairline py-3 text-[11px] tracking-[0.16em] text-ink-muted sm:mb-12">
          <span>DIGITAL PORTFOLIO</span>
          <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
          <span className="text-olive">LEMON SUMMER</span>
          <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
          <span className="tabular-index">ULIS — VNU · 2026</span>
        </div>

        {/* Asymmetric Magazine Cover Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns: Pure editorial typography on porcelain paper */}
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="font-display text-4xl font-light leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              <BlurText
                as="span"
                text="Hành trình học tập và"
                className="block"
                stagger={0.04}
              />
              <span className="mt-1 block">
                <span className="italic font-normal text-olive">trưởng thành</span>{' '}
                <span>trong</span>{' '}
                <Highlighter color="rgba(233, 216, 82, 0.55)" delay={0.35}>
                  thời đại số &amp; AI
                </Highlighter>
              </span>
            </h1>

            {/* Author metadata block with 1px botanical olive vertical rule */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 border-l border-olive pl-5"
            >
              <p className="text-xs font-medium tracking-[0.14em] text-ink">
                {personal.fullName.toUpperCase()}
              </p>
              <p className="mt-1.5 text-sm text-ink-muted">
                Sinh viên {personal.major.replace(/^Ngành\s+/i, 'ngành ')} ·{' '}
                {personal.universityShort}
              </p>
              <p className="mt-1 tabular-index text-xs tracking-[0.08em] text-olive">
                MSSV: {personal.studentId}
              </p>
            </motion.div>

            {/* Hairline divider + Bilingual quote */}
            <motion.figure
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 max-w-xl border-t border-hairline pt-7"
            >
              <blockquote className="font-display text-lg font-light italic leading-relaxed text-ink sm:text-xl">
                &ldquo;{hero.quote.en}&rdquo;
              </blockquote>
              <figcaption className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Tạm dịch: {hero.quote.vi}
              </figcaption>
            </motion.figure>
          </div>

          {/* Right 5 columns: Frameless Gallery Print harmonizing with dark studio backdrop */}
          <motion.figure
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-[2px] bg-charcoal">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={heroImageUrl}
                  alt={hero.heroImageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Exhibition-style minimal caption below print */}
            <figcaption className="mt-4 flex items-center justify-between text-[11px] tracking-[0.18em] text-ink-muted">
              <span className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-ink/35" aria-hidden="true" />
                <span className="font-medium text-ink">
                  {hero.illustrationTag.toUpperCase()}
                </span>
              </span>
              <span className="tabular-index text-ink-subtle">FIG. 01</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
