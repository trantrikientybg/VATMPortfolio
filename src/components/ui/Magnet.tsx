import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';

export interface MagnetProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  maxOffset?: number;
  wrapperClassName?: string;
  innerClassName?: string;
}

export function Magnet({
  children,
  padding = 48,
  disabled = false,
  magnetStrength = 4,
  maxOffset = 6,
  wrapperClassName = '',
  innerClassName = '',
  style,
  ...props
}: MagnetProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner || disabled) return undefined;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return undefined;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = wrapper.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = event.clientX - cx;
      const dy = event.clientY - cy;

      const outsideX = Math.max(0, Math.abs(dx) - rect.width / 2);
      const outsideY = Math.max(0, Math.abs(dy) - rect.height / 2);
      const outside = Math.hypot(outsideX, outsideY);

      if (outside <= padding) {
        let tx = dx / magnetStrength;
        let ty = dy / magnetStrength;
        const len = Math.hypot(tx, ty);
        if (len > maxOffset && len > 0) {
          tx = (tx / len) * maxOffset;
          ty = (ty / len) * maxOffset;
        }
        inner.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      } else {
        inner.style.transform = 'translate3d(0px, 0px, 0)';
      }
    };

    const handleReset = () => {
      inner.style.transform = 'translate3d(0px, 0px, 0)';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handleReset);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handleReset);
      inner.style.transform = 'translate3d(0px, 0px, 0)';
    };
  }, [disabled, magnetStrength, maxOffset, padding]);

  return (
    <div
      ref={wrapperRef}
      className={wrapperClassName}
      style={{ position: 'relative', display: 'inline-block', ...style }}
      {...props}
    >
      <div
        ref={innerRef}
        className={innerClassName}
        style={{
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
