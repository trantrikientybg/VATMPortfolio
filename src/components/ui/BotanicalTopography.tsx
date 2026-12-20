import { memo } from 'react';
import { cn } from '../../lib/utils';

interface BotanicalTopographyProps {
  className?: string;
}

/**
 * Organic contour line-art inspired by React Bits Topography (light SVG edition).
 * Keeps total WebGL2 canvas count strictly within the 3-canvas page budget.
 */
export const BotanicalTopography = memo(function BotanicalTopography({
  className,
}: BotanicalTopographyProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none opacity-[0.22]',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="xMidYMid slice"
        className="topo-drift h-full w-full scale-[1.06]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left orchard hill contours */}
        <g stroke="#FFFDF5" strokeLinecap="round">
          <path
            d="M-80 268C12 184 134 118 258 148C382 178 442 290 364 388C286 486 112 496 -14 432C-78 400 -122 310 -80 268Z"
            strokeWidth="1.15"
            strokeOpacity="0.82"
          />
          <path
            d="M-28 282C36 218 134 166 230 190C326 214 374 298 314 372C254 446 118 452 24 402C-24 376 -62 316 -28 282Z"
            strokeWidth="0.7"
            strokeOpacity="0.65"
          />
          <path
            d="M28 292C72 248 140 214 202 228C264 242 296 300 256 348C216 396 124 400 62 368C32 352 4 316 28 292Z"
            strokeWidth="0.65"
            strokeOpacity="0.58"
          />
          <path
            d="M84 300C112 276 150 256 184 266C218 276 234 308 210 332C186 356 134 358 100 342C82 334 68 314 84 300Z"
            strokeWidth="0.65"
            strokeOpacity="0.5"
          />
        </g>

        {/* Continuous sweeping valley relief lines */}
        <g stroke="#F9EC68" strokeLinecap="round">
          <path
            d="M-40 120C140 190 296 62 508 118C720 174 824 312 1044 260C1264 208 1340 88 1500 132"
            strokeWidth="1.15"
            strokeOpacity="0.62"
          />
          <path
            d="M-40 164C152 226 322 108 526 164C730 220 842 352 1068 298C1294 244 1352 128 1500 176"
            strokeWidth="0.7"
            strokeOpacity="0.46"
          />
          <path
            d="M-40 208C164 262 348 152 544 210C740 268 860 392 1092 336C1324 280 1364 170 1500 220"
            strokeWidth="0.65"
            strokeOpacity="0.38"
          />
          <path
            d="M-40 72C128 140 272 18 486 72C700 126 806 270 1020 218C1234 166 1326 44 1500 84"
            strokeWidth="0.65"
            strokeOpacity="0.42"
          />
        </g>

        {/* Right sunlit terrace contours */}
        <g stroke="#FFFDF5" strokeLinecap="round">
          <path
            d="M998 88C1074 14 1236 -18 1354 34C1472 86 1510 216 1446 312C1382 408 1222 444 1102 384C982 324 922 162 998 88Z"
            strokeWidth="1.15"
            strokeOpacity="0.76"
          />
          <path
            d="M1056 122C1116 66 1236 42 1324 82C1412 122 1440 218 1392 288C1344 358 1224 384 1134 338C1044 292 996 178 1056 122Z"
            strokeWidth="0.7"
            strokeOpacity="0.6"
          />
          <path
            d="M1116 154C1160 112 1244 96 1304 124C1364 152 1384 218 1350 264C1316 310 1234 328 1172 296C1110 264 1072 196 1116 154Z"
            strokeWidth="0.65"
            strokeOpacity="0.52"
          />
          <path
            d="M1176 184C1202 160 1248 152 1280 168C1312 184 1324 218 1304 242C1284 266 1238 274 1204 256C1170 238 1150 208 1176 184Z"
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
        </g>

        {/* Subtle mid-ridge contour connecting both sides */}
        <path
          d="M440 420C544 348 672 330 788 372C886 408 972 448 1072 426"
          stroke="#FFFDF5"
          strokeWidth="0.7"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M482 462C566 398 676 382 774 418C852 446 922 478 1004 468"
          stroke="#F9EC68"
          strokeWidth="0.65"
          strokeOpacity="0.38"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
});
