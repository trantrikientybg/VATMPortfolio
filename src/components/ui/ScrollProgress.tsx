import { motion, useScroll } from 'motion/react';
import { cn } from '../../lib/utils';

interface ScrollProgressProps {
  className?: string;
}

export function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        'pointer-events-none h-[1.5px] w-full origin-left bg-gradient-to-r from-[#2F5626] via-[#568C3B] to-[#F9EC68]',
        className
      )}
      style={{ scaleX: scrollYProgress }}
    />
  );
}
