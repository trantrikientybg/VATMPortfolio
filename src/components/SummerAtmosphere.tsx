import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';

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
  { id: 1, left: '6%', size: 4, duration: 18, delay: 0, drift: 12, opacity: 0.48 },
  { id: 2, left: '14%', size: 2.5, duration: 14, delay: 3, drift: -8, opacity: 0.42 },
  { id: 3, left: '23%', size: 5, duration: 21, delay: 6, drift: 14, opacity: 0.44 },
  { id: 4, left: '34%', size: 3, duration: 16, delay: 2, drift: -10, opacity: 0.38 },
  { id: 5, left: '47%', size: 4.5, duration: 19, delay: 8, drift: 9, opacity: 0.42 },
  { id: 6, left: '58%', size: 2.5, duration: 15, delay: 1, drift: -12, opacity: 0.40 },
  { id: 7, left: '69%', size: 5.5, duration: 22, delay: 5, drift: 15, opacity: 0.45 },
  { id: 8, left: '78%', size: 3.5, duration: 17, delay: 9, drift: -9, opacity: 0.46 },
  { id: 9, left: '87%', size: 4, duration: 20, delay: 4, drift: 11, opacity: 0.44 },
  { id: 10, left: '94%', size: 3, duration: 15, delay: 7, drift: -10, opacity: 0.45 },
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

export function SummerAtmosphere({ fizzTrigger = 0 }: SummerAtmosphereProps) {
  const prefersReduced = useReducedMotion();
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const lastScrollYRef = useRef(0);
  const lastBurstTimeRef = useRef(0);

  const spawnBurst = (count: number, seedPrefix: string) => {
    const now = Date.now();
    if (now - lastBurstTimeRef.current < 320) return;
    lastBurstTimeRef.current = now;

    const batch: BurstParticle[] = Array.from({ length: count }, (_, i) => ({
      key: `${seedPrefix}-${now}-${i}`,
      left: 10 + ((i * 17 + (now % 13)) % 82),
      size: 3 + (i % 4),
      dx: (i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 6),
      duration: 1.2 + (i % 4) * 0.22,
    }));

    setBursts((prev) => [...prev.slice(-14), ...batch]);
    window.setTimeout(() => {
      const keys = new Set(batch.map((b) => b.key));
      setBursts((prev) => prev.filter((item) => !keys.has(item.key)));
    }, 2000);
  };

  // Trigger gentle soda fizz burst when user switches learning stage
  useEffect(() => {
    if (prefersReduced || fizzTrigger === 0) return;
    spawnBurst(9, 'stage');
  }, [fizzTrigger, prefersReduced]);

  // Trigger subtle effervescent fizz when user scrolls briskly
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
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Ambient effervescent soda bubbles rising slowly */}
      {AMBIENT_BUBBLES.map((bubble) => {
        const style = {
          left: bubble.left,
          bottom: '-16px',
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
            className="soda-bubble absolute rounded-full border border-white/85 bg-gradient-to-br from-white/75 via-[#F9EC68]/25 to-transparent shadow-[0_0_6px_rgba(249,236,104,0.35)]"
          />
        );
      })}

      {/* Interactive soda fizz bursts on stage change / fast scroll */}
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
            className="fizz-particle absolute rounded-full border border-white/90 bg-gradient-to-br from-white/85 via-[#F9EC68]/40 to-transparent shadow-[0_0_8px_rgba(249,236,104,0.45)]"
          />
        );
      })}
    </div>
  );
}
