import { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

interface CitrusGridPatternProps {
  className?: string;
  width?: number;
  height?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
}

interface GridSquare {
  id: number;
  pos: [number, number];
  iteration: number;
}

/**
 * Architectural notebook grid with soft sunlit citron squares fading in and out.
 * Ported cleanly from MagicUI's AnimatedGridPattern for the Journey section.
 */
export const CitrusGridPattern = memo(function CitrusGridPattern({
  className,
  width = 48,
  height = 48,
  numSquares = 22,
  maxOpacity = 0.34,
  duration = 4.5,
  repeatDelay = 1.2,
}: CitrusGridPatternProps) {
  const id = useId().replace(/:/g, '');
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<SVGSVGElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [squares, setSquares] = useState<GridSquare[]>([]);

  const getPos = useCallback(
    (dims: { width: number; height: number }): [number, number] => [
      Math.floor((Math.random() * dims.width) / width),
      Math.floor((Math.random() * dims.height) / height),
    ],
    [width, height]
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = entry.contentRect.width;
        const nextHeight = entry.contentRect.height;
        setDimensions((current) => {
          if (current.width === nextWidth && current.height === nextHeight) {
            return current;
          }
          return { width: nextWidth, height: nextHeight };
        });
      }
    });

    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!dimensions.width || !dimensions.height) return;
    setSquares(
      Array.from({ length: numSquares }, (_, i) => ({
        id: i,
        pos: [
          Math.floor(((i * 37) % 97) * 0.01 * (dimensions.width / width)),
          Math.floor(((i * 53 + 11) % 91) * 0.01 * (dimensions.height / height)),
        ],
        iteration: 0,
      }))
    );
  }, [dimensions.width, dimensions.height, numSquares, width, height]);

  const updateSquarePosition = useCallback(
    (squareId: number) => {
      if (prefersReduced) return;
      setSquares((currentSquares) => {
        const current = currentSquares[squareId];
        if (!current || current.id !== squareId) return currentSquares;

        const nextSquares = currentSquares.slice();
        nextSquares[squareId] = {
          ...current,
          pos: getPos(dimensions),
          iteration: current.iteration + 1,
        };
        return nextSquares;
      });
    },
    [dimensions, getPos, prefersReduced]
  );

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full select-none',
        className
      )}
      style={{
        maskImage:
          'radial-gradient(ellipse 88% 84% at 50% 48%, black 42%, transparent 98%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 88% 84% at 50% 48%, black 42%, transparent 98%)',
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={-1}
          y={-1}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            stroke="rgba(70, 107, 52, 0.16)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <svg x={-1} y={-1} className="overflow-visible">
        {squares.map(({ pos: [squareX, squareY], id: sqId, iteration }, index) =>
          prefersReduced ? (
            <rect
              key={sqId}
              width={width - 1}
              height={height - 1}
              x={squareX * width + 1}
              y={squareY * height + 1}
              fill="#F3DF58"
              fillOpacity={0.22}
              strokeWidth="0"
            />
          ) : (
            <motion.rect
              key={`${sqId}-${iteration}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: maxOpacity }}
              transition={{
                duration,
                repeat: 1,
                delay: (index % 8) * 0.35,
                repeatType: 'reverse',
                repeatDelay,
                ease: 'easeInOut',
              }}
              onAnimationComplete={() => updateSquarePosition(sqId)}
              width={width - 1}
              height={height - 1}
              x={squareX * width + 1}
              y={squareY * height + 1}
              fill="#F3DF58"
              strokeWidth="0"
            />
          )
        )}
      </svg>
    </svg>
  );
});
