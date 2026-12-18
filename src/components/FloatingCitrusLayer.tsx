import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '../lib/utils';

type CitrusAsset = 'lemon-slice.png' | 'ice-cube.png' | 'lemon-splash.png';

interface FloatingCitrusProps {
  asset: CitrusAsset;
  className?: string;
  imgClassName?: string;
  yRange?: [number, number];
  rotateRange?: [number, number];
  bounceKey?: number;
}

export function FloatingCitrus({
  asset,
  className,
  imgClassName,
  yRange = [20, -28],
  rotateRange = [-8, 14],
  bounceKey,
}: FloatingCitrusProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], yRange);
  const rotate = useTransform(smoothProgress, [0, 1], rotateRange);

  const src = `${import.meta.env.BASE_URL}images/${asset}`;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <motion.div
        style={prefersReduced ? undefined : { y, rotate }}
        className="will-change-transform"
      >
        <motion.img
          key={bounceKey !== undefined ? `bounce-${bounceKey}` : undefined}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          initial={
            prefersReduced || bounceKey === undefined
              ? false
              : { scale: 0.94, rotate: -4 }
          }
          animate={
            prefersReduced || bounceKey === undefined
              ? undefined
              : { scale: 1, rotate: 0 }
          }
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 18,
          }}
          className={cn(
            'h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(31,74,35,0.18)]',
            imgClassName
          )}
        />
      </motion.div>
    </div>
  );
}
