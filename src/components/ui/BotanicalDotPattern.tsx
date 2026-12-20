import { memo, useId } from 'react';
import { cn } from '../../lib/utils';

interface BotanicalDotPatternProps {
  className?: string;
  spacing?: number;
  radius?: number;
  color?: string;
  opacity?: number;
}

/**
 * High-performance SVG <pattern> dot grid inspired by MagicUI's DotPattern.
 * Uses a single pattern primitive instead of thousands of animated DOM nodes.
 */
export const BotanicalDotPattern = memo(function BotanicalDotPattern({
  className,
  spacing = 24,
  radius = 1.15,
  color = '#4C7338',
  opacity = 0.14,
}: BotanicalDotPatternProps) {
  const patternId = useId().replace(/:/g, '');

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full select-none',
        className
      )}
      style={{
        color,
        opacity,
        maskImage:
          'radial-gradient(ellipse 94% 86% at 50% 48%, black 52%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 94% 86% at 50% 48%, black 52%, transparent 100%)',
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          width={spacing}
          height={spacing}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={spacing / 2} cy={spacing / 2} r={radius} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
});
