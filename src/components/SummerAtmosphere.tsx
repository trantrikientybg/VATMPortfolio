import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

interface BokehOrb {
  id: string;
  className: string;
  background: string;
  range: [number, number];
}

const SUN_BOKEH_ORBS: BokehOrb[] = [
  {
    id: 'bokeh-tl',
    className: 'top-[6%] -left-24 h-[20rem] w-[20rem] sm:h-[24rem] sm:w-[24rem]',
    background:
      'radial-gradient(circle, rgba(249, 236, 104, 0.30) 0%, rgba(249, 236, 104, 0.11) 54%, transparent 74%)',
    range: [0, 95],
  },
  {
    id: 'bokeh-tr',
    className: 'top-[28%] -right-28 h-[22rem] w-[22rem] sm:h-[26rem] sm:w-[26rem]',
    background:
      'radial-gradient(circle, rgba(185, 217, 167, 0.32) 0%, rgba(185, 217, 167, 0.11) 56%, transparent 74%)',
    range: [-30, 80],
  },
  {
    id: 'bokeh-ml',
    className: 'top-[56%] -left-20 h-[16rem] w-[16rem] sm:h-[20rem] sm:w-[20rem]',
    background:
      'radial-gradient(circle, rgba(249, 236, 104, 0.27) 0%, rgba(185, 217, 167, 0.12) 55%, transparent 74%)',
    range: [40, -70],
  },
  {
    id: 'bokeh-br',
    className: 'bottom-[10%] -right-20 h-[18rem] w-[18rem] sm:h-[22rem] sm:w-[22rem]',
    background:
      'radial-gradient(circle, rgba(249, 236, 104, 0.28) 0%, transparent 72%)',
    range: [30, -85],
  },
  {
    id: 'bokeh-bl',
    className: 'bottom-[-4%] left-[8%] hidden h-[14rem] w-[14rem] lg:block',
    background:
      'radial-gradient(circle, rgba(185, 217, 167, 0.28) 0%, transparent 72%)',
    range: [-15, -60],
  },
];

interface BotanicalMote {
  id: number;
  side: 'left' | 'right';
  offset: string;
  top: string;
  kind: 'leaf' | 'dust';
  size: number;
  duration: number;
  delay: number;
  rotate: number;
  opacity: number;
}

// Placed strictly in outer margins so desktop 1440px side rails feel alive without crossing prose
const BOTANICAL_MOTES: BotanicalMote[] = [
  { id: 1, side: 'left', offset: '2.5%', top: '14%', kind: 'leaf', size: 16, duration: 14, delay: 0, rotate: -22, opacity: 0.52 },
  { id: 2, side: 'left', offset: '6.5%', top: '34%', kind: 'dust', size: 6, duration: 11, delay: 2, rotate: 0, opacity: 0.50 },
  { id: 3, side: 'left', offset: '3.2%', top: '54%', kind: 'leaf', size: 13, duration: 16, delay: 4, rotate: 34, opacity: 0.44 },
  { id: 4, side: 'left', offset: '8.5%', top: '72%', kind: 'dust', size: 5, duration: 12, delay: 1.5, rotate: 0, opacity: 0.54 },
  { id: 5, side: 'left', offset: '4.0%', top: '86%', kind: 'leaf', size: 15, duration: 15, delay: 3.2, rotate: -14, opacity: 0.46 },
  { id: 6, side: 'right', offset: '3.0%', top: '18%', kind: 'dust', size: 6, duration: 13, delay: 1, rotate: 0, opacity: 0.54 },
  { id: 7, side: 'right', offset: '7.2%', top: '38%', kind: 'leaf', size: 15, duration: 15, delay: 2.8, rotate: 24, opacity: 0.48 },
  { id: 8, side: 'right', offset: '3.6%', top: '58%', kind: 'dust', size: 5.5, duration: 12, delay: 5, rotate: 0, opacity: 0.52 },
  { id: 9, side: 'right', offset: '8.0%', top: '76%', kind: 'leaf', size: 14, duration: 17, delay: 0.6, rotate: -30, opacity: 0.45 },
  { id: 10, side: 'right', offset: '2.8%', top: '90%', kind: 'dust', size: 6.5, duration: 14, delay: 3.8, rotate: 0, opacity: 0.50 },
];

interface AmbientBubble {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

const AMBIENT_BUBBLES: AmbientBubble[] = [
  { id: 1, left: '4%', size: 7.5, duration: 19, delay: 0, drift: 14, opacity: 0.72 },
  { id: 2, left: '9%', size: 5.5, duration: 15, delay: 3.5, drift: -10, opacity: 0.66 },
  { id: 3, left: '16%', size: 9, duration: 22, delay: 6, drift: 16, opacity: 0.64 },
  { id: 4, left: '24%', size: 6, duration: 17, delay: 2, drift: -12, opacity: 0.58 },
  { id: 5, left: '33%', size: 7, duration: 20, delay: 8.5, drift: 10, opacity: 0.56 },
  { id: 6, left: '42%', size: 5, duration: 16, delay: 1.2, drift: -9, opacity: 0.54 },
  { id: 7, left: '53%', size: 6.5, duration: 18, delay: 5.4, drift: 11, opacity: 0.55 },
  { id: 8, left: '64%', size: 5.5, duration: 15, delay: 9.2, drift: -12, opacity: 0.58 },
  { id: 9, left: '72%', size: 8.5, duration: 21, delay: 4.1, drift: 15, opacity: 0.62 },
  { id: 10, left: '79%', size: 6.5, duration: 16, delay: 7.8, drift: -10, opacity: 0.64 },
  { id: 11, left: '85%', size: 9.5, duration: 23, delay: 2.6, drift: 14, opacity: 0.64 },
  { id: 12, left: '90%', size: 7, duration: 17, delay: 6.4, drift: -11, opacity: 0.68 },
  { id: 13, left: '94%', size: 6, duration: 15, delay: 1.8, drift: -8, opacity: 0.70 },
  { id: 14, left: '97%', size: 8, duration: 20, delay: 4.9, drift: 9, opacity: 0.68 },
];

interface BurstParticle {
  key: string;
  left: number;
  size: number;
  dx: number;
  duration: number;
}

interface SummerAtmosphereProps {
  fizzTrigger?: number;
}

function BokehLayer({ orb, progress }: { orb: BokehOrb; progress: ReturnType<typeof useSpring> }) {
  const y = useTransform(progress, [0, 1], orb.range);

  return (
    <motion.div
      style={{ y, background: orb.background }}
      className={`absolute rounded-full blur-2xl will-change-transform ${orb.className}`}
    />
  );
}

/**
 * Three-layer Lemon Summer ambient depth atmosphere:
 *  - Far: Scroll-parallax Sun Bokeh orbs
 *  - Mid: Margin-pinned Botanical Motes & sunlit dust flecks
 *  - Near: Crisp translucent Soda Bubbles (4px-9px) + reactive fizz bursts
 */
export function SummerAtmosphere({ fizzTrigger = 0 }: SummerAtmosphereProps) {
  const prefersReduced = useReducedMotion();
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const lastScrollYRef = useRef(0);
  const lastBurstTimeRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    restDelta: 0.001,
  });

  const spawnBurst = (count: number, seedPrefix: string) => {
    const now = Date.now();
    if (now - lastBurstTimeRef.current < 340) return;
    lastBurstTimeRef.current = now;

    const batch: BurstParticle[] = Array.from({ length: count }, (_, i) => ({
      key: `${seedPrefix}-${now}-${i}`,
      left: 6 + ((i * 19 + (now % 13)) % 88),
      size: 4 + (i % 5),
      dx: (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 6),
      duration: 1.25 + (i % 4) * 0.22,
    }));

    setBursts((prev) => [...prev.slice(-14), ...batch]);
    window.setTimeout(() => {
      const keys = new Set(batch.map((b) => b.key));
      setBursts((prev) => prev.filter((item) => !keys.has(item.key)));
    }, 2100);
  };

  useEffect(() => {
    if (prefersReduced || fizzTrigger === 0) return;
    spawnBurst(9, 'stage');
  }, [fizzTrigger, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastScrollYRef.current);
      lastScrollYRef.current = y;
      if (delta > 65) {
        spawnBurst(5, 'scroll');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [prefersReduced]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden select-none"
    >
      {/* Layer 1 (Far): Sun Bokeh parallax orbs */}
      <div className="absolute inset-0">
        {SUN_BOKEH_ORBS.map((orb) => (
          <BokehLayer key={orb.id} orb={orb} progress={smoothProgress} />
        ))}
      </div>

      {/* Layer 2 (Mid): Botanical Motes drifting strictly along outer side margins */}
      <div className="absolute inset-0 hidden md:block">
        {BOTANICAL_MOTES.map((mote) => {
          const style = {
            top: mote.top,
            [mote.side]: mote.offset,
            '--mote-duration': `${mote.duration}s`,
            '--mote-delay': `${mote.delay}s`,
            '--mote-rotate': `${mote.rotate}deg`,
            opacity: mote.opacity,
          } as CSSProperties;

          if (mote.kind === 'leaf') {
            return (
              <div
                key={mote.id}
                style={style}
                className="mote-drift absolute text-[#466B34]"
              >
                <svg
                  width={mote.size}
                  height={mote.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 19c2.5-9.5 8-14 14-14 0 6-4.5 11.5-14 14Z" />
                  <path d="M5 19L15 9" strokeOpacity="0.65" />
                </svg>
              </div>
            );
          }

          return (
            <span
              key={mote.id}
              style={{
                ...style,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
              }}
              className="mote-drift absolute rounded-full border border-[#466B34]/32 bg-gradient-to-br from-[#F9EC68]/92 to-white shadow-[0_0_10px_rgba(249,236,104,0.60)]"
            />
          );
        })}
      </div>

      {/* Layer 3 (Near): Crisp translucent Soda Bubbles (4px–9px) */}
      {AMBIENT_BUBBLES.map((bubble) => {
        const style = {
          left: bubble.left,
          bottom: '-18px',
          width: `${bubble.size}px`,
          height: `${bubble.size}px`,
          '--bubble-duration': `${bubble.duration}s`,
          '--bubble-delay': `${bubble.delay}s`,
          '--bubble-drift': `${bubble.drift}px`,
          '--bubble-opacity': bubble.opacity,
        } as CSSProperties;

        return (
          <span
            key={bubble.id}
            style={style}
            className="soda-bubble absolute rounded-full border border-[#466B34]/34 bg-gradient-to-br from-white/95 via-[#F9EC68]/48 to-transparent shadow-[0_0_10px_rgba(70,107,52,0.22)]"
          />
        );
      })}

      {/* Reactive soda fizz bursts on stage switch / brisk scroll */}
      {bursts.map((particle) => {
        const style = {
          left: `${particle.left}%`,
          bottom: '8vh',
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          '--burst-x': `${particle.dx}px`,
          '--burst-duration': `${particle.duration}s`,
        } as CSSProperties;

        return (
          <span
            key={particle.key}
            style={style}
            className="fizz-particle absolute rounded-full border border-[#789B55]/28 bg-gradient-to-br from-white/95 via-[#F9EC68]/45 to-transparent shadow-[0_0_10px_rgba(120,155,85,0.2)]"
          />
        );
      })}
    </div>
  );
}
