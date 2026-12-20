import { memo, useId, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface MiniLemonadeProgressProps {
  onScrollToTop: () => void;
  hidden?: boolean;
}

const STEP_LABELS = [
  'Hái chanh',
  'Cắt lát & Bạc hà',
  'Vắt cốt 6 chặng',
  'Thả đá & Sủi bọt',
  'Rót đầy ly chanh',
] as const;

function getActIndex(progress: number): number {
  if (progress < 0.18) return 0;
  if (progress < 0.42) return 1;
  if (progress < 0.68) return 2;
  if (progress < 0.88) return 3;
  return 4;
}

/**
 * Compact 44×44px scroll progress & back-to-top widget for mobile & tablet (< 1280px).
 * Displays a minimalist lemonade glass filling 0% -> 100% with the active act tooltip.
 */
export const MiniLemonadeProgress = memo(function MiniLemonadeProgress({
  onScrollToTop,
  hidden = false,
}: MiniLemonadeProgressProps) {
  const prefersReduced = !!useReducedMotion();
  const clipId = `${useId().replace(/:/g, '')}-mini-glass`;
  const [actIndex, setActIndex] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const progress = prefersReduced ? scrollYProgress : smoothProgress;

  // Map scroll progress 0 -> 1 linearly into inner glass fill (y: 22 -> 8, height: 0 -> 14)
  const liquidY = useTransform(progress, [0, 1], [22, 8]);
  const liquidHeight = useTransform(progress, [0, 1], [0, 14]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = getActIndex(latest);
    setActIndex((prev) => (prev === next ? prev : next));
  });

  const currentLabel = STEP_LABELS[actIndex];

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-5 bottom-5 z-40 xl:hidden"
        >
          <button
            type="button"
            onClick={onScrollToTop}
            aria-label={`Lên đầu trang — ${currentLabel}`}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-[#789B55]/25 bg-white/85 text-orchard shadow-[0_6px_20px_-6px_rgba(31,74,35,0.22)] backdrop-blur-md transition-colors hover:border-olive/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-olive"
          >
            {/* Outer subtle progress ring */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -rotate-90"
            >
              <circle
                cx="22"
                cy="22"
                r="20.5"
                stroke="#789B55"
                strokeOpacity="0.16"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="22"
                cy="22"
                r="20.5"
                stroke="#789B55"
                strokeWidth="1.6"
                strokeLinecap="round"
                style={{ pathLength: progress }}
              />
            </svg>

            {/* Inner minimalist filling LemonadeGlass */}
            <svg
              width="22"
              height="24"
              viewBox="0 0 24 26"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <defs>
                <clipPath id={clipId}>
                  <path d="M 6.5 8 L 17.5 8 L 16.2 20.4 A 1.8 1.8 0 0 1 14.4 22 L 9.6 22 A 1.8 1.8 0 0 1 7.8 20.4 Z" />
                </clipPath>
              </defs>
              <path d="M 12 8 L 14.8 3" stroke="#2F5626" strokeWidth="1.3" />
              <circle
                cx="16.8"
                cy="8"
                r="3.1"
                fill="#F9EC68"
                fillOpacity="0.85"
                stroke="#2F5626"
                strokeWidth="1.1"
              />
              <g clipPath={`url(#${clipId})`}>
                <motion.rect
                  x={5}
                  width={14}
                  fill="#F7E96B"
                  style={{ y: liquidY, height: liquidHeight }}
                />
              </g>
              <path
                d="M 6.5 8 L 17.5 8 L 16.2 20.4 A 1.8 1.8 0 0 1 14.4 22 L 9.6 22 A 1.8 1.8 0 0 1 7.8 20.4 Z"
                stroke="#2F5626"
                strokeWidth="1.35"
              />
            </svg>

            {/* Compact act tooltip on hover / keyboard focus */}
            <span
              role="tooltip"
              className="pointer-events-none absolute top-1/2 right-[calc(100%+10px)] -translate-y-1/2 rounded-full border border-[#789B55]/20 bg-[#FFFDF5]/95 px-3 py-1 text-[11px] font-medium whitespace-nowrap text-ink opacity-0 shadow-xs backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {currentLabel}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
