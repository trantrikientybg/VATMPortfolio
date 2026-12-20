import { memo, useId } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '../../lib/utils';
import { LemonSliceIcon } from '../BotanicalIcons';

interface BotanicalSealProps {
  text?: string;
  className?: string;
}

/**
 * Circular botanical editorial seal inspired by MagicUI SpinningText.
 * Combines slow ambient rotation with scroll-linked angular progression.
 */
export const BotanicalSeal = memo(function BotanicalSeal({
  text = 'LEMON SUMMER · A FRESH JOURNEY · 2026 · ',
  className,
}: BotanicalSealProps) {
  const prefersReduced = !!useReducedMotion();
  const circleId = `seal-path-${useId().replace(/:/g, '')}`;

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const scrollRotate = useTransform(smoothScroll, [0, 1], [0, 180]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex h-24 w-24 items-center justify-center rounded-full border border-[#4C7338]/24 bg-[#FFFDF5]/70 shadow-[0_8px_24px_-12px_rgba(31,74,35,0.2)] backdrop-blur-xs select-none',
        className
      )}
    >
      {/* Scroll-linked outer ring rotation */}
      <motion.div
        style={prefersReduced ? undefined : { rotate: scrollRotate }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Slow continuous ambient rotation (stopped under prefers-reduced-motion) */}
        <svg
          viewBox="0 0 100 100"
          className={cn('h-full w-full', !prefersReduced && 'seal-spin')}
        >
          <defs>
            <path
              id={circleId}
              d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#4C7338"
            strokeOpacity="0.18"
            strokeWidth="0.7"
          />
          <circle
            cx="50"
            cy="50"
            r="24"
            fill="none"
            stroke="#4C7338"
            strokeOpacity="0.22"
            strokeWidth="0.7"
          />
          <text
            fill="#2F5626"
            fontSize="7.4"
            fontWeight="500"
            letterSpacing="1.65"
            className="uppercase"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            <textPath href={`#${circleId}`} startOffset="0%">
              {text}
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Center fine botanical lemon slice mark */}
      <LemonSliceIcon
        className="relative z-10 h-6 w-6 text-olive"
        strokeWidth={1.35}
      />
    </div>
  );
});
