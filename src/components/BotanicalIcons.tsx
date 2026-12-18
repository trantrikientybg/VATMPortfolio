import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function LemonSliceIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="7" strokeOpacity="0.55" />
      <path d="M12 5v14" />
      <path d="M5 12h14" />
      <path d="M7.05 7.05l9.9 9.9" />
      <path d="M16.95 7.05l-9.9 9.9" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MintLeafIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M5 19c2.5-9.5 8-14 14-14 0 6-4.5 11.5-14 14Z" />
      <path d="M5 19L15 9" />
      <path d="M10.5 13.5l.5-3" />
      <path d="M12.5 11.5l3 .5" />
    </svg>
  );
}

export function WaterDropIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 3.25C12 3.25 6 10.2 6 14.5a6 6 0 0 0 12 0c0-4.3-6-11.25-6-11.25Z" />
      <path d="M9.5 15a2.5 2.5 0 0 0 2 2.4" strokeOpacity="0.65" />
    </svg>
  );
}

export function IceCubeIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M8 8.5c1.5-.8 3.2-.8 4.8 0" strokeOpacity="0.65" />
      <path d="M8 14.5l3.5-3.5" strokeOpacity="0.45" />
      <path d="M13 16l3-3" strokeOpacity="0.45" />
    </svg>
  );
}

export function SunRayIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.75v2.5M12 18.75v2.5M4.75 12h-2M21.25 12h-2" />
      <path d="M6.2 6.2l1.75 1.75M16.05 16.05l1.75 1.75M17.8 6.2l-1.75 1.75M7.95 16.05L6.2 17.8" />
    </svg>
  );
}

export function LemonadeGlassIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M11 16h24l-2.8 31a4 4 0 0 1-4 3.6H17.8a4 4 0 0 1-4-3.6L11 16Z" />
      <path d="M12.2 24.5c4.5 1.8 8.5-1.6 13-0.4 3.6 1 6.5.2 8.6-.6" strokeOpacity="0.7" />
      <rect x="16.5" y="29" width="6.5" height="6.5" rx="1.5" transform="rotate(-8 16.5 29)" strokeOpacity="0.75" />
      <rect x="24" y="34" width="6" height="6" rx="1.5" transform="rotate(10 24 34)" strokeOpacity="0.75" />
      <path d="M29 16a7 7 0 1 1 8.5 5.4" />
      <path d="M35 15l-4.5 3.5" strokeOpacity="0.65" />
      <path d="M24 16L29 4" />
    </svg>
  );
}
