import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { LemonSliceIcon } from './BotanicalIcons';

interface LemonDisplayAccentProps {
  className?: string;
}

export function LemonDisplayAccent({ className }: LemonDisplayAccentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 75]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-label="Lemon Summer — A Fresh Journey of Growth"
    >
      <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-citrus">
        <span className="inline-flex items-center font-display text-sm font-medium tracking-[0.22em] text-ink/85 sm:text-base">
          <span>LEM</span>
          <motion.span
            style={prefersReduced ? undefined : { rotate }}
            className="mx-[0.12em] inline-flex items-center justify-center text-citrus"
            aria-hidden="true"
          >
            <LemonSliceIcon className="h-[1.05em] w-[1.05em]" />
          </motion.span>
          <span className="sr-only">O</span>
          <span>N SUMMER</span>
        </span>
        <span className="h-px w-8 bg-mint" aria-hidden="true" />
        <span className="font-display text-sm italic text-ink-muted sm:text-base">
          A Fresh Journey of Growth
        </span>
      </div>
    </div>
  );
}
