import { memo, useId, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '../lib/utils';

export type StickerSectionKey =
  | 'hero'
  | 'about'
  | 'journey'
  | 'reflection'
  | 'contact';

type StickerKind =
  | 'photo-lemon-slice'
  | 'photo-ice-cube'
  | 'photo-lemon-splash'
  | 'svg-whole-lemon'
  | 'svg-citrus-sprig'
  | 'svg-sunburst'
  | 'svg-fresh-stamp';

interface StickerConfig {
  id: string;
  kind: StickerKind;
  className: string;
  rotate: number;
  parallax: [number, number];
}

const SECTION_STICKERS: Record<StickerSectionKey, StickerConfig[]> = {
  hero: [
    {
      id: 'hero-sprig',
      kind: 'svg-citrus-sprig',
      className: 'left-3 bottom-5 w-[56px] sm:bottom-auto sm:left-5 sm:top-20 sm:w-[82px]',
      rotate: 11,
      parallax: [10, -14],
    },
    {
      id: 'hero-lemon',
      kind: 'svg-whole-lemon',
      className: 'hidden md:block left-3 bottom-12 w-[90px] xl:left-8',
      rotate: -12,
      parallax: [14, -18],
    },
  ],
  about: [
    {
      id: 'about-slice',
      kind: 'photo-lemon-slice',
      className: 'hidden xl:block left-3 top-[36%] w-[94px] 2xl:left-8',
      rotate: -14,
      parallax: [16, -16],
    },
    {
      id: 'about-sun',
      kind: 'svg-sunburst',
      className: 'left-2 bottom-6 w-[56px] sm:left-6 sm:w-[86px]',
      rotate: 9,
      parallax: [12, -14],
    },
  ],
  journey: [
    {
      id: 'journey-stamp',
      kind: 'svg-fresh-stamp',
      className: 'hidden xl:block left-3 top-[22%] w-[94px] 2xl:left-8',
      rotate: 13,
      parallax: [14, -16],
    },
    {
      id: 'journey-splash',
      kind: 'photo-lemon-splash',
      className: 'hidden lg:block left-4 bottom-12 w-[100px] xl:left-8',
      rotate: -10,
      parallax: [16, -18],
    },
  ],
  reflection: [
    {
      id: 'reflection-sprig',
      kind: 'svg-citrus-sprig',
      className: 'hidden xl:block left-3 top-[12%] w-[88px] 2xl:left-8',
      rotate: -11,
      parallax: [14, -14],
    },
    {
      id: 'reflection-ice',
      kind: 'photo-ice-cube',
      className: 'hidden xl:block left-3 top-[49%] w-[88px] 2xl:left-8',
      rotate: 14,
      parallax: [-14, 16],
    },
    {
      id: 'reflection-lemon',
      kind: 'svg-whole-lemon',
      className: 'hidden xl:block left-4 top-[78%] w-[90px] 2xl:left-8',
      rotate: -13,
      parallax: [16, -16],
    },
    {
      id: 'reflection-mobile-stamp',
      kind: 'svg-fresh-stamp',
      className: 'right-3 top-14 w-[54px] md:hidden',
      rotate: 12,
      parallax: [8, -8],
    },
  ],
  contact: [
    {
      id: 'contact-lemon',
      kind: 'svg-whole-lemon',
      className: 'hidden md:block left-4 top-18 w-[86px] xl:left-14',
      rotate: -14,
      parallax: [12, -14],
    },
    {
      id: 'contact-sun',
      kind: 'svg-sunburst',
      className: 'hidden lg:block right-20 bottom-16 w-[82px] xl:right-24',
      rotate: 12,
      parallax: [-10, 14],
    },
  ],
};

function DieCutFilter({ id }: { id: string }) {
  return (
    <filter
      id={id}
      x="-30%"
      y="-30%"
      width="160%"
      height="160%"
      colorInterpolationFilters="sRGB"
    >
      {/* Smooth rounded ~7px white vinyl die-cut contour with zero jagged pixels */}
      <feGaussianBlur in="SourceAlpha" stdDeviation="3.8" result="blurred" />
      <feComponentTransfer in="blurred" result="expanded">
        <feFuncA type="linear" slope="28" intercept="-2.2" />
      </feComponentTransfer>
      <feFlood floodColor="#FFFFFF" result="white" />
      <feComposite
        in="white"
        in2="expanded"
        operator="in"
        result="whiteBorder"
      />
      <feDropShadow
        in="whiteBorder"
        dx="0"
        dy="4.5"
        stdDeviation="4.5"
        floodColor="#14210F"
        floodOpacity="0.14"
        result="shadowedBorder"
      />
      <feMerge>
        <feMergeNode in="shadowedBorder" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

function StickerArtwork({ kind }: { kind: StickerKind }) {
  const uid = useId().replace(/:/g, '');
  const filterId = `dc-${uid}`;
  const gradId = `gr-${uid}`;
  const textPathId = `tp-${uid}`;
  const base = import.meta.env.BASE_URL;

  if (
    kind === 'photo-lemon-slice' ||
    kind === 'photo-ice-cube' ||
    kind === 'photo-lemon-splash'
  ) {
    const file =
      kind === 'photo-lemon-slice'
        ? 'lemon-slice.png'
        : kind === 'photo-ice-cube'
          ? 'ice-cube.png'
          : 'lemon-splash.png';

    return (
      <svg
        viewBox="0 0 164 164"
        className="h-auto w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <DieCutFilter id={filterId} />
        </defs>
        <g filter={`url(#${filterId})`}>
          <image
            href={`${base}images/${file}`}
            x="22"
            y="22"
            width="120"
            height="120"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>
      </svg>
    );
  }

  if (kind === 'svg-whole-lemon') {
    return (
      <svg
        viewBox="-26 -26 152 152"
        className="h-auto w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <DieCutFilter id={filterId} />
          <radialGradient id={gradId} cx="38%" cy="34%" r="64%">
            <stop offset="0%" stopColor="#FAF07A" />
            <stop offset="56%" stopColor="#F5DC49" />
            <stop offset="100%" stopColor="#DFB51D" />
          </radialGradient>
        </defs>
        <g filter={`url(#${filterId})`}>
          {/* Botanical stem & twin olive leaves */}
          <path
            d="M49 27 C49 18, 53 12, 58 8"
            stroke="#3E632C"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M52 20 C42 7, 25 8, 22 20 C32 28, 45 26, 52 20 Z"
            fill="#4C7A34"
          />
          <path
            d="M28 19 C36 18, 44 19, 49 20"
            stroke="#92BD6B"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M54 20 C65 8, 82 10, 82 23 C73 30, 60 27, 54 20 Z"
            fill="#89B861"
          />
          <path
            d="M57 20 C65 20, 72 21, 78 22"
            stroke="#4C7A34"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Sculpted sunlit whole lemon body */}
          <path
            d="M15 58 C12 42, 27 28, 50 28 C73 28, 88 42, 85 58 C88 61, 88 65, 83 68 C78 82, 65 90, 50 90 C35 90, 22 82, 17 68 C12 65, 12 61, 15 58 Z"
            fill={`url(#${gradId})`}
          />
          {/* Subtle dimple highlights & sheen arc */}
          <path
            d="M29 49 C34 40, 44 36, 54 37"
            stroke="#FFFDF2"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.68"
            fill="none"
          />
          <circle cx="67" cy="68" r="1.6" fill="#C99C14" fillOpacity="0.55" />
          <circle cx="72" cy="61" r="1.3" fill="#C99C14" fillOpacity="0.45" />
          <circle cx="61" cy="73" r="1.3" fill="#C99C14" fillOpacity="0.48" />
        </g>
      </svg>
    );
  }

  if (kind === 'svg-citrus-sprig') {
    return (
      <svg
        viewBox="-26 -26 152 152"
        className="h-auto w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <DieCutFilter id={filterId} />
        </defs>
        <g filter={`url(#${filterId})`}>
          {/* Graceful curving branch */}
          <path
            d="M16 84 C36 62, 58 42, 86 16"
            stroke="#3E632C"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Back upper leaf */}
          <path
            d="M52 46 C44 26, 48 12, 64 14 C68 28, 63 40, 52 46 Z"
            fill="#89B861"
          />
          <path
            d="M54 43 C56 32, 59 23, 62 17"
            stroke="#3E632C"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Mid left deep olive leaf */}
          <path
            d="M36 62 C18 54, 10 38, 22 28 C34 34, 40 48, 36 62 Z"
            fill="#4C7A34"
          />
          <path
            d="M34 58 C29 48, 25 39, 23 32"
            stroke="#B9D9A7"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Lower right bright sage leaf */}
          <path
            d="M56 49 C74 44, 88 52, 84 66 C70 68, 59 61, 56 49 Z"
            fill="#6B9B4A"
          />
          <path
            d="M59 52 C68 55, 75 59, 80 63"
            stroke="#DFF0C8"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tiny cream lemon blossom bud */}
          <g transform="translate(72, 29)">
            <circle cx="0" cy="-6" r="5" fill="#FFFDF5" />
            <circle cx="5.7" cy="-1.8" r="5" fill="#FFFDF5" />
            <circle cx="3.5" cy="4.8" r="5" fill="#FFFDF5" />
            <circle cx="-3.5" cy="4.8" r="5" fill="#FFFDF5" />
            <circle cx="-5.7" cy="-1.8" r="5" fill="#FFFDF5" />
            <circle cx="0" cy="0" r="3.8" fill="#F5DC49" />
          </g>
        </g>
      </svg>
    );
  }

  if (kind === 'svg-sunburst') {
    const rayAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
    return (
      <svg
        viewBox="-26 -26 152 152"
        className="h-auto w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <DieCutFilter id={filterId} />
          <radialGradient id={gradId} cx="42%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#FFF088" />
            <stop offset="65%" stopColor="#F9D648" />
            <stop offset="100%" stopColor="#E9B81C" />
          </radialGradient>
        </defs>
        <g filter={`url(#${filterId})`}>
          {rayAngles.map((deg, i) => (
            <path
              key={deg}
              d={
                i % 2 === 0
                  ? 'M50 8 L53.8 25 L46.2 25 Z'
                  : 'M50 15 L52.8 26.5 L47.2 26.5 Z'
              }
              fill={i % 2 === 0 ? '#F9D648' : '#F2BC26'}
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="22" fill={`url(#${gradId})`} />
          <path
            d="M38 43 C41 37, 47 35, 53 36"
            stroke="#FFFDF5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.68"
            fill="none"
          />
        </g>
      </svg>
    );
  }

  // 'svg-fresh-stamp'
  return (
    <svg
      viewBox="-26 -26 152 152"
      className="h-auto w-full overflow-visible"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <DieCutFilter id={filterId} />
        <path
          id={textPathId}
          d="M 50,50 m -32,0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0"
        />
      </defs>
      <g filter={`url(#${filterId})`}>
        <circle cx="50" cy="50" r="44" fill="#FFFDF4" />
        <circle
          cx="50"
          cy="50"
          r="40.5"
          fill="none"
          stroke="#4C7A34"
          strokeWidth="2.4"
        />
        <circle cx="50" cy="50" r="23" fill="#F9EC68" fillOpacity="0.52" />
        <circle
          cx="50"
          cy="50"
          r="23"
          fill="none"
          stroke="#3E632C"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <text
          fill="#294A1E"
          fontSize="8.6"
          fontWeight="600"
          letterSpacing="1.8"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          <textPath href={`#${textPathId}`} startOffset="0%">
            FRESH · SUMMER · 2026 ·{' '}
          </textPath>
        </text>
        {/* Minimalist chilled lemonade glass center */}
        <path d="M51 43 L56 32" stroke="#294A1E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="58" cy="43" r="5" fill="#F5DC49" stroke="#294A1E" strokeWidth="1.4" />
        <path
          d="M41 43 L59 43 L56.8 63 A2.4 2.4 0 0 1 54.4 65.2 L45.6 65.2 A2.4 2.4 0 0 1 43.2 63 Z"
          fill="#FFFDF5"
          stroke="#294A1E"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M42.8 51 L57.2 51 L56.2 62.6 A1.6 1.6 0 0 1 54.6 64 L45.4 64 A1.6 1.6 0 0 1 43.8 62.6 Z"
          fill="#F7E359"
        />
      </g>
    </svg>
  );
}

function StickerItem({ config }: { config: StickerConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = !!useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], config.parallax);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-[4] select-none',
        config.className
      )}
    >
      <motion.div
        style={{
          y: prefersReduced ? 0 : y,
          rotate: config.rotate,
        }}
        className="will-change-transform"
      >
        <StickerArtwork kind={config.kind} />
      </motion.div>
    </div>
  );
}

/**
 * Curated Korean stationery vinyl die-cut summer stickers (6–8px smooth white border).
 * Mounted per section at z-[4] (above patterns, below z-10 content) and clear of LemonadeCraftingRail.
 */
export const SectionStickers = memo(function SectionStickers({
  section,
}: {
  section: StickerSectionKey;
}) {
  const items = SECTION_STICKERS[section];
  return (
    <>
      {items.map((item) => (
        <StickerItem key={item.id} config={item} />
      ))}
    </>
  );
});

export const SummerStickersLayer = SectionStickers;
