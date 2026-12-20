import { memo, useId } from 'react';
import { cn } from '../../lib/utils';

interface PaperGrainProps {
  className?: string;
  frequency?: number;
  octaves?: number;
  slope?: number;
}

/**
 * Fine editorial cotton-paper texture overlay.
 * Ported cleanly from MagicUI's NoiseTexture for the light Lemon Summer aesthetic.
 */
export const PaperGrain = memo(function PaperGrain({
  className,
  frequency = 0.65,
  octaves = 4,
  slope = 0.18,
}: PaperGrainProps) {
  const filterId = useId().replace(/:/g, '');

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-[3] size-full opacity-[0.035] mix-blend-multiply select-none',
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id={filterId}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency={frequency}
          numOctaves={octaves}
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="linear" slope={slope} />
          <feFuncG type="linear" slope={slope} />
          <feFuncB type="linear" slope={slope} />
        </feComponentTransfer>
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
});
