import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import type { HeroData, PersonalInfo } from '../../data/portfolioData';
import { BlurText } from '../ui/BlurText';
import { BotanicalSeal } from '../ui/BotanicalSeal';
import { Highlighter } from '../ui/Highlighter';
import { KomorebiShadows } from '../ui/KomorebiShadows';
import { OrganicSectionDivider } from '../ui/OrganicSectionDivider';
import { SunlitSideRays } from '../ui/SunlitSideRays';
import { SectionStickers } from '../SummerStickersLayer';

interface HeroSectionProps {
  hero: HeroData;
  personal: PersonalInfo;
}

export function HeroSection({ hero, personal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 28,
    restDelta: 0.001,
  });

  // Multi-layer 3D depth-of-field scroll parallax
  const sliceY = useTransform(smoothScroll, [0, 1], [0, -72]);
  const sliceRotate = useTransform(smoothScroll, [0, 1], [6, 28]);
  const iceY = useTransform(smoothScroll, [0, 1], [0, -110]);
  const iceRotate = useTransform(smoothScroll, [0, 1], [-8, 12]);
  const watermarkX = useTransform(smoothScroll, [0, 1], [0, -45]);

  const base = import.meta.env.BASE_URL;
  const heroImageUrl = `${base}images/hero-lemonade.png`;
  const lemonSliceUrl = `${base}images/lemon-slice.png`;
  const iceCubeUrl = `${base}images/ice-cube.png`;

  const handlePosterMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny, active: true });
  };

  const handlePosterLeave = () => {
    setPointer({ x: 0, y: 0, active: false });
  };

  return (
    <section
      ref={sectionRef}
      id="mo-dau"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-gradient-to-b from-[#FFFDF5] via-[#FFFDF5] to-[#FFFBF0] pt-22 pb-20 sm:pt-24 sm:pb-24 lg:flex lg:min-h-[calc(100vh-0.5rem)] lg:flex-col lg:justify-center lg:pt-20 lg:pb-20"
    >
      {/* Morning Sunlight Pool, WebGL2 Sun Rays & Komorebi foliage shadows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <SunlitSideRays
          origin="top-right"
          rayColor1="#F9EC68"
          rayColor2="#B9D9A7"
          blend={0.45}
          lightMode={true}
          opacity={0.38}
          dust={0.35}
          maxDevicePixelRatio={1.5}
          className="opacity-70 md:opacity-100"
        />
        <KomorebiShadows variant="hero" />
        <div
          className="caustic-shimmer absolute -top-24 right-[-6%] h-[36rem] w-[36rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 243, 161, 0.44) 0%, rgba(249, 236, 104, 0.14) 52%, transparent 74%)',
          }}
        />
        <div
          className="caustic-shimmer-delayed absolute bottom-0 left-[-8%] h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(210, 238, 195, 0.32) 0%, transparent 72%)',
          }}
        />

        {/* Giant Editorial Display Watermark */}
        <motion.div
          style={prefersReduced ? undefined : { x: watermarkX }}
          className="absolute top-[16%] left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[17vw] font-light tracking-[-0.04em] text-orchard opacity-[0.042] sm:text-[13vw]"
        >
          LEMON SUMMER
        </motion.div>
      </div>

      <SectionStickers section="hero" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        {/* Top architectural index bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-y-2 border-y border-hairline py-3 text-[11px] tracking-[0.16em] text-ink-muted sm:mb-12">
          <span>DIGITAL PORTFOLIO</span>
          <span
            className="hidden h-3 w-px bg-hairline sm:inline-block"
            aria-hidden="true"
          />
          <span className="font-medium text-olive">LEMON SUMMER</span>
          <span
            className="hidden h-3 w-px bg-hairline sm:inline-block"
            aria-hidden="true"
          />
          <span className="tabular-index">ULIS — VNU · 2026</span>
        </div>

        {/* Asymmetric Magazine Cover Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns: Sunlit Editorial Typography */}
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
                <span className="font-normal italic text-olive">
                  trưởng thành
                </span>{' '}
                <span>trong</span>{' '}
                <Highlighter color="rgba(249, 236, 104, 0.65)" delay={0.35}>
                  thời đại số &amp; AI
                </Highlighter>
              </span>
            </h1>

            {/* Author metadata block + Botanical circular editorial seal */}
            <div className="mt-9 flex max-w-xl items-center justify-between gap-6">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-l border-olive pl-5"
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

              <BotanicalSeal className="hidden shrink-0 sm:flex" />
            </div>

            {/* Hairline divider + Bilingual quote */}
            <motion.figure
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 max-w-xl border-t border-hairline pt-7"
            >
              <blockquote className="font-display text-lg font-light italic leading-relaxed text-ink sm:text-xl">
                &ldquo;{hero.quote.en}&rdquo;
              </blockquote>
              <figcaption className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Tạm dịch: {hero.quote.vi}
              </figcaption>
            </motion.figure>
          </div>

          {/* Right 5 columns: Multi-Layer 3D Depth-of-Field Poster */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseMove={handlePosterMove}
            onMouseLeave={handlePosterLeave}
            style={{ perspective: 1000 }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            {/* Base Poster Frame: hero-lemonade.png */}
            <div
              style={
                prefersReduced
                  ? undefined
                  : {
                      transform: `rotateX(${(-pointer.y * 3.5).toFixed(2)}deg) rotateY(${(pointer.x * 3.5).toFixed(2)}deg)`,
                      transition: pointer.active
                        ? 'transform 140ms ease-out'
                        : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }
              }
              className="relative z-10 overflow-hidden rounded-2xl bg-[#E8F1E2] shadow-[0_28px_60px_-20px_rgba(31,74,35,0.24)] ring-1 ring-white/85"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={heroImageUrl}
                  alt={hero.heroImageAlt}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>

              {/* Subtle sunlight sheen across glass surface */}
              {!prefersReduced && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: pointer.active ? 0.45 : 0,
                    background: `radial-gradient(circle at ${((pointer.x + 1) * 50).toFixed(0)}% ${((pointer.y + 1) * 50).toFixed(0)}%, rgba(255, 253, 245, 0.55) 0%, rgba(249, 236, 104, 0.16) 40%, transparent 72%)`,
                  }}
                />
              )}

              {/* Minimalist frosted-glass caption label */}
              <div className="absolute right-3.5 bottom-3.5 z-10 rounded-full border border-white/90 bg-white/82 px-3.5 py-1 shadow-xs backdrop-blur-md">
                <span className="font-display text-[11px] font-medium tracking-[0.14em] text-ink uppercase">
                  {hero.illustrationTag}
                </span>
              </div>
            </div>

            {/* Layer 2 (Mid-foreground 3D Depth): Floating HD Lemon Slice */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReduced
                  ? undefined
                  : {
                      y: sliceY,
                      rotate: sliceRotate,
                    }
              }
              className="pointer-events-none absolute -top-7 -right-6 z-20 hidden w-24 select-none md:block lg:-right-8 lg:w-28"
            >
              <img
                src={lemonSliceUrl}
                alt=""
                style={
                  prefersReduced
                    ? undefined
                    : {
                        transform: `translate3d(${(-pointer.x * 10).toFixed(1)}px, ${(-pointer.y * 10).toFixed(1)}px, 0)`,
                        transition: pointer.active
                          ? 'transform 160ms ease-out'
                          : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }
                }
                className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(76,115,56,0.24)]"
              />
            </motion.div>

            {/* Layer 3 (Near-foreground 3D Bokeh Depth): Floating HD Ice Cube */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReduced
                  ? undefined
                  : {
                      y: iceY,
                      rotate: iceRotate,
                    }
              }
              className="pointer-events-none absolute -bottom-7 -left-6 z-20 hidden w-20 select-none md:block lg:-left-8 lg:w-24"
            >
              <img
                src={iceCubeUrl}
                alt=""
                style={
                  prefersReduced
                    ? undefined
                    : {
                        transform: `translate3d(${(pointer.x * 14).toFixed(1)}px, ${(pointer.y * 14).toFixed(1)}px, 0)`,
                        transition: pointer.active
                          ? 'transform 160ms ease-out'
                          : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }
                }
                className="h-auto w-full object-contain blur-[0.5px] drop-shadow-[0_18px_26px_rgba(31,74,35,0.20)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Seamless organic wave transition from Hero (#FFFBF0) into About (#F4FAF0) */}
      <OrganicSectionDivider
        position="bottom"
        fill="#F4FAF0"
        variant="gentle"
        className="absolute inset-x-0 bottom-0 z-[6] -mb-px"
      />
    </section>
  );
}
