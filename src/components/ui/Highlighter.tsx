import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface HighlighterProps {
  children: ReactNode;
  color?: string;
  className?: string;
  delay?: number;
}

export function Highlighter({
  children,
  color = 'rgba(233, 216, 82, 0.55)',
  className,
  delay = 0.25,
}: HighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-8%' });
  const prefersReduced = useReducedMotion();

  return (
    <span
      ref={ref}
      className={cn('relative isolate inline-block whitespace-nowrap', className)}
    >
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        animate={isInView || prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ backgroundColor: color }}
        className="pointer-events-none absolute inset-x-[-2px] bottom-[0.06em] z-0 h-[0.34em] origin-left rounded-[1px]"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}
