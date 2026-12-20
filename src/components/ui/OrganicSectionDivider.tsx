import { memo, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { cn } from '../../lib/utils';

interface OrganicSectionDividerProps {
  fill: string;
  position?: 'top' | 'bottom';
  flipX?: boolean;
  variant?: 'gentle' | 'sway';
  className?: string;
}

const WAVE_PATHS = {
  // Bottom wave sits at bottom of section and fills upward from bottom edge
  bottom: {
    gentle:
      'M0,26 C260,44 520,8 780,26 C1040,44 1260,12 1440,24 L1440,48 L0,48 Z',
    sway: 'M0,18 C220,42 460,6 720,28 C980,50 1230,10 1440,26 L1440,48 L0,48 Z',
  },
  // Top wave sits at top of section and fills downward from top edge
  top: {
    gentle:
      'M0,0 L1440,0 L1440,22 C1220,40 960,8 720,26 C480,44 220,10 0,24 Z',
    sway: 'M0,0 L1440,0 L1440,26 C1200,8 940,42 680,24 C420,6 190,40 0,18 Z',
  },
} as const;

/**
 * Shallow seamless SVG wave divider with subtle scroll-linked vertical breathing.
 * Match `fill` exactly to the adjacent section background for zero 1px seams.
 */
export const OrganicSectionDivider = memo(function OrganicSectionDivider({
  fill,
  position = 'bottom',
  flipX = false,
  variant = 'gentle',
  className,
}: OrganicSectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = !!useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1.08, 0.92]);

  const d = WAVE_PATHS[position][variant];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none w-full overflow-hidden leading-none select-none',
        position === 'top' ? '-mt-px' : '-mb-px',
        className
      )}
    >
      <motion.div
        style={{
          scaleY: prefersReduced ? 1 : scaleY,
          transformOrigin: position === 'top' ? 'top center' : 'bottom center',
        }}
        className="w-full will-change-transform"
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className={cn('block h-9 w-full sm:h-12', flipX && '-scale-x-100')}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d={d} fill={fill} />
        </svg>
      </motion.div>
    </div>
  );
});
