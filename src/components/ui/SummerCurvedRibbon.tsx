import {
  memo,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { cn } from '../../lib/utils';

interface SummerCurvedRibbonProps {
  marqueeText?: string;
  speed?: number;
  curveAmount?: number;
  direction?: 'left' | 'right';
  interactive?: boolean;
  pauseOnHover?: boolean;
  color?: string;
  edgeFade?: number;
  fontSize?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
  outline?: boolean;
  scrollBoost?: number;
  className?: string;
}

interface DragState {
  active: boolean;
  x: number;
  time: number;
  scale: number;
  velocity: number;
}

const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 112;
const MAX_FLING = 3200;
const WAVE_LENGTH = 960;
const TAU = Math.PI * 2;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const wrapOffset = (value: number, length: number) =>
  length > 0 ? (((value % length) + length) % length) - length : value;

const buildEdgeMask = (amount: number) => {
  const size = Math.min(Math.max(amount, 0), 1) * 50;
  if (size <= 0) return undefined;
  return `linear-gradient(to right, transparent 0%, black ${size.toFixed(1)}%, black ${(100 - size).toFixed(1)}%, transparent 100%)`;
};

const buildWavePath = (amplitude: number, baseline: number) => {
  const from = -120;
  const to = VIEW_WIDTH + 120;
  const k = TAU / WAVE_LENGTH;
  const y = (x: number) => baseline + amplitude * Math.cos(k * (x - VIEW_WIDTH / 2));
  const slope = (x: number) =>
    -amplitude * k * Math.sin(k * (x - VIEW_WIDTH / 2));
  const count = Math.ceil((to - from) / (WAVE_LENGTH / 8));
  const step = (to - from) / count;
  const f = (n: number) => n.toFixed(2);
  let d = `M${f(from)},${f(y(from))}`;
  for (let i = 0; i < count; i++) {
    const x0 = from + i * step;
    const x1 = x0 + step;
    d += ` C${f(x0 + step / 3)},${f(y(x0) + (slope(x0) * step) / 3)} ${f(x1 - step / 3)},${f(y(x1) - (slope(x1) * step) / 3)} ${f(x1)},${f(y(x1))}`;
  }
  return d;
};

/**
 * Compact wave-shaped Fraunces outline ribbon divider between About and Journey.
 * Ported cleanly from React Bits CurvedLoop (min-h-screen removed, reduced-motion safe).
 */
export const SummerCurvedRibbon = memo(function SummerCurvedRibbon({
  marqueeText = 'STAY FRESH · KEEP GROWING · LEMON SUMMER · ULIS 2026 · ',
  speed = 0.85,
  curveAmount = 140,
  direction = 'left',
  interactive = true,
  pauseOnHover = false,
  color = '#4C7338',
  edgeFade = 0.16,
  fontSize = 46,
  fontWeight = 300,
  letterSpacing = 4,
  outline = true,
  scrollBoost = 1.6,
  className,
}: SummerCurvedRibbonProps) {
  const text = useMemo(
    () => (marqueeText.endsWith(' ') ? marqueeText : `${marqueeText} `),
    [marqueeText]
  );
  const pathId = `ribbon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const maskId = `${pathId}-outline`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const textPathsRef = useRef<SVGTextPathElement[]>([]);

  const [spacing, setSpacing] = useState(0);
  const [pathLength, setPathLength] = useState(0);
  const [dragging, setDragging] = useState(false);

  const spacingRef = useRef(0);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const directionRef = useRef<'left' | 'right'>(direction);
  const hoverRef = useRef(false);
  const scrollRef = useRef({ distance: 0, level: 0 });
  const dragRef = useRef<DragState>({
    active: false,
    x: 0,
    time: 0,
    scale: 1,
    velocity: 0,
  });

  const waveD = useMemo(() => {
    const baseline = VIEW_HEIGHT / 2 + fontSize * 0.34;
    return buildWavePath(curveAmount * 0.18, baseline);
  }, [curveAmount, fontSize]);

  const ready = spacing > 0;
  const copies = ready ? Math.ceil((pathLength || 1800) / spacing) + 3 : 1;
  const plain = text.repeat(copies);
  const mask = buildEdgeMask(edgeFade);

  const applyOffset = () => {
    const value = `${offsetRef.current}px`;
    for (const node of textPathsRef.current) {
      node.setAttribute('startOffset', value);
    }
  };

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      if (measureRef.current) {
        setSpacing(measureRef.current.getComputedTextLength());
      }
    };
    measure();
    let active = true;
    document.fonts?.ready.then(() => active && measure());
    document.fonts?.addEventListener?.('loadingdone', measure);
    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && svgRef.current) ro.observe(svgRef.current);
    return () => {
      active = false;
      document.fonts?.removeEventListener?.('loadingdone', measure);
      ro?.disconnect();
    };
  }, [text, fontSize, fontWeight, letterSpacing]);

  useIsomorphicLayoutEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [waveD]);

  useIsomorphicLayoutEffect(() => {
    if (!ready) return;
    spacingRef.current = spacing;
    offsetRef.current = wrapOffset(offsetRef.current, spacing);
  }, [ready, spacing]);

  useIsomorphicLayoutEffect(() => {
    textPathsRef.current = svgRef.current
      ? Array.from(svgRef.current.querySelectorAll('textPath'))
      : [];
    applyOffset();
  });

  useEffect(() => {
    if (!scrollBoost) return undefined;
    let lastY = window.scrollY;
    const onScroll = () => {
      const nextY = window.scrollY;
      scrollRef.current.distance += Math.abs(nextY - lastY);
      lastY = nextY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollBoost]);

  useEffect(() => {
    if (!ready) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    let raf = 0;
    let last = 0;
    let visible = true;

    const tick = (now: number) => {
      raf = 0;
      if (!visible || reduced) return;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const scroll = scrollRef.current;
      const rate = dt > 0 ? scroll.distance / dt : 0;
      scroll.distance = 0;
      scroll.level +=
        (rate - scroll.level) *
        (1 - Math.exp(-dt * (rate > scroll.level ? 10 : 2.4)));

      if (!dragRef.current.active) {
        const sign = directionRef.current === 'right' ? 1 : -1;
        const halted = pauseOnHover && hoverRef.current;
        const target = halted ? 0 : sign * speed * 52;
        const extra = halted ? 0 : sign * scroll.level * scrollBoost * 0.25;
        velocityRef.current +=
          (target - velocityRef.current) * (1 - Math.exp(-dt * 3));
        const step = (velocityRef.current + extra) * dt;
        if (Math.abs(step) > 0.0001) {
          offsetRef.current = wrapOffset(
            offsetRef.current + step,
            spacingRef.current
          );
          applyOffset();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const startIfReady = () => {
      if (visible && !reduced && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onReducedChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        startIfReady();
      }
    };
    mq.addEventListener('change', onReducedChange);

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) {
              scrollRef.current.level = 0;
              startIfReady();
            } else if (raf) {
              cancelAnimationFrame(raf);
              raf = 0;
            }
          })
        : null;
    if (observer && containerRef.current) observer.observe(containerRef.current);

    startIfReady();

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      mq.removeEventListener('change', onReducedChange);
    };
  }, [ready, speed, pauseOnHover, scrollBoost]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (
      !interactive ||
      !ready ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = svgRef.current?.getBoundingClientRect();
    const width = rect?.width || VIEW_WIDTH;
    dragRef.current = {
      active: true,
      x: e.clientX,
      time: performance.now(),
      scale: VIEW_WIDTH / width,
      velocity: 0,
    };
    velocityRef.current = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const now = performance.now();
    const delta = (e.clientX - drag.x) * drag.scale;
    const dt = Math.max(now - drag.time, 1) / 1000;
    drag.x = e.clientX;
    drag.time = now;
    drag.velocity = drag.velocity * 0.5 + (delta / dt) * 0.5;
    offsetRef.current = wrapOffset(offsetRef.current + delta, spacingRef.current);
    applyOffset();
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    setDragging(false);
    const fling =
      performance.now() - drag.time > 100
        ? 0
        : Math.max(-MAX_FLING, Math.min(MAX_FLING, drag.velocity));
    velocityRef.current = fling;
    if (Math.abs(fling) > 60) {
      directionRef.current = fling > 0 ? 'right' : 'left';
    }
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'relative flex h-[92px] w-full items-center overflow-hidden bg-citrus-cream select-none sm:h-[108px]',
        className
      )}
      style={{
        cursor: interactive ? (dragging ? 'grabbing' : 'grab') : 'auto',
        touchAction: interactive ? 'pan-y' : 'auto',
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
        endDrag();
      }}
    >
      <svg
        ref={svgRef}
        className="block h-full w-full overflow-visible uppercase opacity-[0.48]"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize,
          fontWeight,
          letterSpacing,
        }}
      >
        <text
          ref={measureRef}
          xmlSpace="preserve"
          style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        >
          {text}
        </text>
        <defs>
          <path ref={pathRef} id={pathId} d={waveD} fill="none" stroke="transparent" />
          {ready && outline && (
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x={-VIEW_WIDTH}
              y={-VIEW_HEIGHT}
              width={VIEW_WIDTH * 3}
              height={VIEW_HEIGHT * 3}
            >
              <rect
                x={-VIEW_WIDTH}
                y={-VIEW_HEIGHT}
                width={VIEW_WIDTH * 3}
                height={VIEW_HEIGHT * 3}
                fill="#fff"
              />
              <text xmlSpace="preserve" fill="#000">
                <textPath href={`#${pathId}`} xmlSpace="preserve">
                  {plain}
                </textPath>
              </text>
            </mask>
          )}
        </defs>
        {ready &&
          (outline ? (
            <text
              xmlSpace="preserve"
              fill="none"
              stroke={color}
              strokeWidth={fontSize * 0.036}
              strokeLinejoin="round"
              mask={`url(#${maskId})`}
            >
              <textPath href={`#${pathId}`} xmlSpace="preserve">
                {plain}
              </textPath>
            </text>
          ) : (
            <text xmlSpace="preserve" fill={color}>
              <textPath href={`#${pathId}`} xmlSpace="preserve">
                {plain}
              </textPath>
            </text>
          ))}
      </svg>
    </div>
  );
});
