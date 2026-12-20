import { memo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface CitrusRippleProps {
  pulseKey?: number;
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  className?: string;
}

/**
 * Concentric citrus water-ripple behind the Journey dossier card.
 * Ported cleanly from MagicUI's Ripple, with reactive pulse on stage switch.
 */
export const CitrusRipple = memo(function CitrusRipple({
  pulseKey = 0,
  mainCircleSize = 340,
  mainCircleOpacity = 0.34,
  numCircles = 6,
  className,
}: CitrusRippleProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-visible select-none',
        className
      )}
      style={{
        maskImage:
          'radial-gradient(circle at 50% 50%, black 48%, transparent 88%)',
        WebkitMaskImage:
          'radial-gradient(circle at 50% 50%, black 48%, transparent 88%)',
      }}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 94;
        const opacity = Math.max(0.06, mainCircleOpacity - i * 0.036);
        const style = {
          width: `${size}px`,
          height: `${size}px`,
          opacity,
          animationDelay: `${i * 0.28}s`,
          top: '50%',
          left: '50%',
        } as CSSProperties;

        return (
          <div
            key={i}
            style={style}
            className="citrus-ripple-ring absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-olive/28 bg-citron/12"
          />
        );
      })}

      {/* Reactive expanding ripple triggered when switching among the 6 Journey stages */}
      {!prefersReduced && pulseKey > 0 && (
        <motion.div
          key={`pulse-${pulseKey}`}
          initial={{ scale: 0.78, opacity: 0.48 }}
          animate={{ scale: 1.32, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-olive/42 bg-citron/18 will-change-transform"
        />
      )}
    </div>
  );
});
