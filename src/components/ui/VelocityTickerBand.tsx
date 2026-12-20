import {
  createContext,
  memo,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'motion/react';
import { cn } from '../../lib/utils';
import { OrganicSectionDivider } from './OrganicSectionDivider';

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const ScrollVelocityContext = createContext<MotionValue<number> | null>(null);

function ScrollVelocityContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, (v) => {
    const sign = v < 0 ? -1 : 1;
    const magnitude = Math.min(4.5, (Math.abs(v) / 1000) * 4.5);
    return sign * magnitude;
  });

  return (
    <ScrollVelocityContext.Provider value={velocityFactor}>
      <div className={cn('relative w-full', className)}>{children}</div>
    </ScrollVelocityContext.Provider>
  );
}

interface ScrollVelocityRowProps {
  children: ReactNode;
  baseVelocity?: number;
  direction?: 1 | -1;
  className?: string;
}

function ScrollVelocityRow({
  children,
  baseVelocity = 2.6,
  direction = 1,
  className,
}: ScrollVelocityRowProps) {
  const velocityFactor = useContext(ScrollVelocityContext);
  const containerRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const [numCopies, setNumCopies] = useState(3);

  const baseX = useMotionValue(0);
  const baseDirectionRef = useRef<number>(direction >= 0 ? 1 : -1);
  const currentDirectionRef = useRef<number>(direction >= 0 ? 1 : -1);
  const unitWidth = useMotionValue(0);

  const isInViewRef = useRef(true);
  const isPageVisibleRef = useRef(true);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const block = blockRef.current;
    if (!container || !block) return undefined;

    const updateSizes = () => {
      const cw = container.offsetWidth || 0;
      const bw = block.scrollWidth || 0;
      unitWidth.set(bw);
      const nextCopies = bw > 0 ? Math.max(3, Math.ceil(cw / bw) + 2) : 3;
      setNumCopies((prev) => (prev === nextCopies ? prev : nextCopies));
    };

    updateSizes();

    const ro = new ResizeObserver(updateSizes);
    ro.observe(container);
    ro.observe(block);

    const io = new IntersectionObserver(([entry]) => {
      isInViewRef.current = entry.isIntersecting;
    });
    io.observe(container);

    const handleVisibility = () => {
      isPageVisibleRef.current = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibility, {
      passive: true,
    });
    handleVisibility();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handlePRM = () => {
      prefersReducedMotionRef.current = mq.matches;
    };
    mq.addEventListener('change', handlePRM);
    handlePRM();

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      mq.removeEventListener('change', handlePRM);
    };
  }, [children, unitWidth]);

  const x = useTransform([baseX, unitWidth], ([v, bw]) => {
    const width = Number(bw) || 1;
    const offset = Number(v) || 0;
    return `${-wrap(0, width, offset)}px`;
  });

  useAnimationFrame((_, delta) => {
    if (
      !isInViewRef.current ||
      !isPageVisibleRef.current ||
      prefersReducedMotionRef.current
    ) {
      return;
    }
    const dt = Math.min(delta / 1000, 0.05);
    const vf = velocityFactor ? velocityFactor.get() : 0;
    const absVf = Math.min(4.5, Math.abs(vf));
    const speedMultiplier = 1 + absVf;

    if (absVf > 0.12) {
      const scrollDirection = vf >= 0 ? 1 : -1;
      currentDirectionRef.current = baseDirectionRef.current * scrollDirection;
    }

    const bw = unitWidth.get() || 0;
    if (bw <= 0) return;
    const pixelsPerSecond = (bw * baseVelocity) / 100;
    const moveBy =
      currentDirectionRef.current * pixelsPerSecond * speedMultiplier * dt;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      ref={containerRef}
      className={cn('w-full overflow-hidden whitespace-nowrap', className)}
    >
      <motion.div
        className="inline-flex transform-gpu items-center will-change-transform select-none"
        style={{ x }}
      >
        {Array.from({ length: numCopies }).map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? blockRef : null}
            aria-hidden={i !== 0}
            className="inline-flex shrink-0 items-center"
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const ROW_TOP =
  'PROMPT ENGINEERING · CHATGPT · NOTEBOOKLM · GAMMA · CANVA · CRITICAL THINKING · DIGITAL CITIZENSHIP · ';
const ROW_BOTTOM =
  'STAY FRESH · KEEP GROWING · AI LITERACY · ACADEMIC INTEGRITY · ULIS VNU · LEMON SUMMER · ';

/**
 * Dual counter-scrolling editorial keyword ticker between Journey and Reflection.
 * Ported cleanly from MagicUI's scroll-based-velocity (stops cleanly on reduced motion).
 */
export const VelocityTickerBand = memo(function VelocityTickerBand() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-x-clip bg-gradient-to-b from-[#FFFBE6] via-[#FAFCEB] to-[#F8FCF5] py-12 select-none sm:py-14"
    >
      {/* Seamless shallow wave transitions matching Journey (#FFFBE6) & Reflection (#F8FCF5) */}
      <OrganicSectionDivider
        position="top"
        fill="#FFFBE6"
        variant="gentle"
        className="absolute inset-x-0 top-0 z-[2] -mt-px"
      />
      <OrganicSectionDivider
        position="bottom"
        fill="#F8FCF5"
        variant="sway"
        flipX
        className="absolute inset-x-0 bottom-0 z-[2] -mb-px"
      />

      <div
        className="relative z-[1] space-y-2"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <ScrollVelocityContainer className="space-y-2">
          <ScrollVelocityRow baseVelocity={2.4} direction={1}>
            <span className="pr-2 font-display text-xl font-light tracking-[0.14em] text-[#3F5E2E] opacity-[0.34] sm:text-2xl md:text-[1.75rem]">
              {ROW_TOP}
            </span>
          </ScrollVelocityRow>
          <ScrollVelocityRow baseVelocity={2.1} direction={-1}>
            <span className="pr-2 font-display text-lg font-light italic tracking-[0.14em] text-[#3E632C] opacity-[0.28] sm:text-xl md:text-2xl">
              {ROW_BOTTOM}
            </span>
          </ScrollVelocityRow>
        </ScrollVelocityContainer>
      </div>
    </div>
  );
});
