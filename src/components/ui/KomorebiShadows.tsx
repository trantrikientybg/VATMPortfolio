import { memo } from 'react';
import { cn } from '../../lib/utils';

interface KomorebiShadowsProps {
  variant: 'hero' | 'mission';
  className?: string;
}

/**
 * Soft botanical lemon-branch shadows mimicking sunlit foliage ("Komorebi").
 * Gently sways via CSS keyframes and pauses cleanly under prefers-reduced-motion.
 */
export const KomorebiShadows = memo(function KomorebiShadows({
  variant,
  className,
}: KomorebiShadowsProps) {
  if (variant === 'mission') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden select-none',
          className
        )}
      >
        {/* Warm sunlit mottling filtering through orchard canopy */}
        <div className="komorebi-sway absolute -top-20 -left-16 h-[24rem] w-[30rem] origin-top-left opacity-[0.09] blur-[18px]">
          <svg
            viewBox="0 0 420 340"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g fill="#F9EC68">
              <ellipse cx="95" cy="95" rx="68" ry="26" transform="rotate(28 95 95)" />
              <ellipse cx="185" cy="128" rx="54" ry="21" transform="rotate(-14 185 128)" />
              <ellipse cx="132" cy="198" rx="62" ry="24" transform="rotate(42 132 198)" />
              <ellipse cx="268" cy="76" rx="48" ry="18" transform="rotate(18 268 76)" />
              <ellipse cx="52" cy="182" rx="44" ry="17" transform="rotate(-24 52 182)" />
            </g>
          </svg>
        </div>

        <div className="komorebi-sway-alt absolute -right-24 -bottom-20 h-[22rem] w-[28rem] origin-bottom-right opacity-[0.08] blur-[20px]">
          <svg
            viewBox="0 0 380 300"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g fill="#FFFDF5">
              <ellipse cx="275" cy="215" rx="74" ry="28" transform="rotate(-22 275 215)" />
              <ellipse cx="195" cy="175" rx="56" ry="20" transform="rotate(16 195 175)" />
              <ellipse cx="245" cy="108" rx="50" ry="18" transform="rotate(-38 245 108)" />
              <ellipse cx="128" cy="236" rx="46" ry="17" transform="rotate(-10 128 236)" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        className
      )}
    >
      {/* Upper-left lemon branch silhouette cast across sunlit paper */}
      <div className="komorebi-sway absolute -top-14 -left-16 h-[28rem] w-[34rem] origin-top-left opacity-[0.075] blur-[18px]">
        <svg
          viewBox="0 0 480 380"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-20 18C92 48 188 104 334 198"
            stroke="#4C7338"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <g fill="#4C7338">
            <path d="M74 52C44 96 42 150 96 168C118 118 112 72 74 52Z" />
            <path d="M142 84C192 52 246 46 270 86C228 116 178 118 142 84Z" />
            <path d="M174 112C136 166 130 226 184 252C212 200 208 144 174 112Z" />
            <path d="M236 144C294 110 356 106 382 146C334 180 278 182 236 144Z" />
            <path d="M274 172C246 226 248 278 298 298C324 248 314 198 274 172Z" />
            <circle cx="116" cy="138" r="24" />
            <circle cx="222" cy="196" r="20" />
          </g>
        </svg>
      </div>

      {/* Subtle lower-left breeze cluster */}
      <div className="komorebi-sway-alt absolute bottom-[8%] -left-20 h-[20rem] w-[24rem] origin-left opacity-[0.06] blur-[18px]">
        <svg
          viewBox="0 0 320 260"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g fill="#4C7338">
            <ellipse cx="90" cy="128" rx="68" ry="26" transform="rotate(-18 90 128)" />
            <ellipse cx="164" cy="86" rx="54" ry="22" transform="rotate(24 164 86)" />
            <ellipse cx="152" cy="182" rx="60" ry="22" transform="rotate(14 152 182)" />
          </g>
        </svg>
      </div>

      {/* Soft far-right sunlit foliage tip */}
      <div className="komorebi-sway absolute top-[32%] -right-24 hidden h-[22rem] w-[22rem] origin-right opacity-[0.065] blur-[18px] lg:block">
        <svg
          viewBox="0 0 300 300"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g fill="#4C7338">
            <ellipse cx="170" cy="112" rx="72" ry="24" transform="rotate(32 170 112)" />
            <ellipse cx="130" cy="184" rx="64" ry="22" transform="rotate(-22 130 184)" />
            <circle cx="204" cy="166" r="24" />
          </g>
        </svg>
      </div>
    </div>
  );
});
