import { memo, useId } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

interface LemonadeCraftingRailProps {
  activeStageIndex: number;
  stagePulseKey: number;
}

const STAGE_NODE_YS = [196, 215, 234, 253, 272, 291] as const;
const SPINE_PATH =
  'M 24 46 C 28 96, 20 142, 24 190 C 27 242, 21 286, 24 338 L 24 396';
const GLASS_PATH =
  'M 14 404 L 34 404 L 31.6 441.5 A 3 3 0 0 1 28.6 444.5 L 19.4 444.5 A 3 3 0 0 1 16.4 441.5 Z';

interface StageNodeProps {
  cy: number;
  index: number;
  progress: MotionValue<number>;
  isActive: boolean;
  pulseKey: number;
  prefersReduced: boolean;
}

function StageNode({
  cy,
  index,
  progress,
  isActive,
  pulseKey,
  prefersReduced,
}: StageNodeProps) {
  const start = 0.42 + index * 0.044;
  const fillOpacity = useTransform(progress, [start - 0.02, start + 0.02], [0.18, 1]);
  const nodeScale = useTransform(
    progress,
    [start - 0.02, start + 0.02, start + 0.06],
    [0.85, 1.15, 1]
  );

  return (
    <g>
      {!prefersReduced && isActive && pulseKey > 0 && (
        <motion.circle
          key={`stage-pulse-${index}-${pulseKey}`}
          cx={24}
          cy={cy}
          r={3.5}
          fill="none"
          stroke="#E5CE38"
          strokeWidth={1.6}
          initial={{ r: 3.5, opacity: 0.9 }}
          animate={{ r: 10.5, opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      <motion.circle
        cx={24}
        cy={cy}
        r={isActive ? 4 : 3.2}
        fill={isActive ? '#F7E96B' : '#FFFDF5'}
        stroke={isActive ? '#2F5626' : '#4C7338'}
        strokeWidth={isActive ? 1.5 : 1.2}
        style={{
          scale: prefersReduced ? 1 : nodeScale,
          transformOrigin: `24px ${cy}px`,
        }}
      />
      <motion.circle
        cx={24}
        cy={cy}
        r={1.7}
        fill="#E5CE38"
        style={{ opacity: isActive ? 1 : fillOpacity }}
      />
    </g>
  );
}

/**
 * Scroll-driven 5-act botanical storytelling rail ("Từ cành chanh đến ly nước mùa hè").
 * Visible on xl+ desktop outer right margin only so it never overlaps page content.
 */
export const LemonadeCraftingRail = memo(function LemonadeCraftingRail({
  activeStageIndex,
  stagePulseKey,
}: LemonadeCraftingRailProps) {
  const prefersReduced = !!useReducedMotion();
  const baseId = useId().replace(/:/g, '');
  const juiceGradId = `${baseId}-juice`;
  const beamGradId = `${baseId}-beam`;
  const glassClipId = `${baseId}-glass`;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const progress = prefersReduced ? scrollYProgress : smoothProgress;

  // Act 1 (0% -> 18%): Lemon detaches from twig and drops down the spine
  const budY = useTransform(progress, [0.02, 0.19], [0, 56]);
  const budOpacity = useTransform(progress, [0, 0.16, 0.22], [1, 1, 0]);

  // Act 2 (18% -> 42%): Cross-section slice rotates + mint leaves converge
  const sliceScale = useTransform(progress, [0.15, 0.24], [0.45, 1]);
  const sliceOpacity = useTransform(progress, [0.15, 0.21], [0.22, 1]);
  const sliceRotate = useTransform(progress, [0.18, 0.44], [0, 270]);
  const leafLeftX = useTransform(progress, [0.22, 0.36], [-11, -1]);
  const leafRightX = useTransform(progress, [0.22, 0.36], [11, 1]);
  const leavesOpacity = useTransform(progress, [0.2, 0.3], [0.15, 1]);

  // Act 3 (42% -> 68%): Golden citrus droplet glides across 6 stage nodes
  const dropletY = useTransform(progress, [0.42, 0.68], [186, 296]);
  const dropletOpacity = useTransform(
    progress,
    [0.39, 0.44, 0.67, 0.72],
    [0, 1, 1, 0.25]
  );

  // Act 4 (68% -> 88%): Ice cubes drift inward + soda bubbles rise
  const cube1X = useTransform(progress, [0.66, 0.86], [-10, -4]);
  const cube1Y = useTransform(progress, [0.66, 0.86], [314, 344]);
  const cube1Rotate = useTransform(progress, [0.66, 0.86], [-18, 6]);
  const cube1Opacity = useTransform(progress, [0.64, 0.76], [0.18, 1]);

  const cube2X = useTransform(progress, [0.68, 0.88], [10, 4]);
  const cube2Y = useTransform(progress, [0.68, 0.88], [324, 360]);
  const cube2Rotate = useTransform(progress, [0.68, 0.88], [22, -10]);
  const cube2Opacity = useTransform(progress, [0.66, 0.78], [0.18, 1]);

  const bubble1Y = useTransform(progress, [0.68, 0.88], [372, 342]);
  const bubble2Y = useTransform(progress, [0.7, 0.9], [378, 350]);
  const bubble3Y = useTransform(progress, [0.69, 0.89], [364, 336]);
  const bubblesOpacity = useTransform(progress, [0.66, 0.74, 0.88, 0.95], [0, 0.85, 0.85, 0.35]);

  // Act 5 (88% -> 100%, gently beginning at 76%): Lemonade fills glass to 85%
  const liquidY = useTransform(progress, [0.76, 1], [445, 410]);
  const liquidHeight = useTransform(progress, [0.76, 1], [0, 35]);
  const meniscusOpacity = useTransform(progress, [0.78, 0.84], [0, 1]);
  const rimSliceRotate = useTransform(progress, [0.86, 1], [-14, 0]);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-2.5 z-[15] hidden w-12 -translate-y-1/2 flex-col items-center select-none xl:right-4 xl:flex"
    >
      <div className="rounded-full border border-[#4C7338]/22 bg-[#FFFDF5]/80 py-3 shadow-[0_8px_28px_-12px_rgba(31,74,35,0.18)] backdrop-blur-[6px]">
        <svg
          width="48"
          height="460"
          viewBox="0 0 48 460"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={juiceGradId}
              x1="0"
              y1="46"
              x2="0"
              y2="396"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4C7338" />
              <stop offset="35%" stopColor="#789B55" />
              <stop offset="72%" stopColor="#E8D64D" />
              <stop offset="100%" stopColor="#F7E96B" />
            </linearGradient>

            <motion.linearGradient
              id={beamGradId}
              gradientUnits="userSpaceOnUse"
              x1="24"
              x2="24"
              initial={{ y1: -80, y2: 20 }}
              animate={
                prefersReduced
                  ? undefined
                  : { y1: [-80, 420], y2: [20, 520] }
              }
              transition={{
                duration: 3.4,
                repeat: Infinity,
                repeatDelay: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <stop offset="0%" stopColor="#F9EC68" stopOpacity="0" />
              <stop offset="50%" stopColor="#F9EC68" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F7E96B" stopOpacity="0" />
            </motion.linearGradient>

            <clipPath id={glassClipId}>
              <path d={GLASS_PATH} />
            </clipPath>
          </defs>

          {/* Ghost dashed spine */}
          <path
            d={SPINE_PATH}
            stroke="#4C7338"
            strokeOpacity={0.18}
            strokeWidth={1.2}
            strokeDasharray="2 4"
          />

          {/* Scroll-drawn botanical juice thread */}
          <motion.path
            d={SPINE_PATH}
            stroke={`url(#${juiceGradId})`}
            strokeWidth={1.85}
            style={{ pathLength: progress }}
          />

          {/* Animated-beam-style shimmer traveling downward along the juice spine */}
          {!prefersReduced && (
            <path
              d={SPINE_PATH}
              stroke={`url(#${beamGradId})`}
              strokeWidth={2.4}
              strokeOpacity={0.85}
            />
          )}

          {/* ACT 1 (0% -> 18%): Botanical lemon branch & detaching lemon bud */}
          <g stroke="#4C7338" strokeWidth={1.35}>
            <path d="M 39 14 C 33 22, 27 25, 24 33" />
            <path
              d="M 31 20 C 24 14, 17 15, 16 22 C 22 26, 28 24, 31 20 Z"
              fill="#B9D9A7"
              fillOpacity={0.48}
            />
            <path
              d="M 34 22 C 39 24, 42 29, 38 33 C 33 31, 31 27, 34 22 Z"
              fill="#B9D9A7"
              fillOpacity={0.4}
            />
          </g>
          <motion.g style={{ y: budY, opacity: budOpacity }}>
            <ellipse
              cx={24}
              cy={44}
              rx={6.8}
              ry={8.2}
              fill="#F9EC68"
              fillOpacity={0.92}
              stroke="#4C7338"
              strokeWidth={1.35}
            />
            <circle cx={21.8} cy={41.4} r={1.1} fill="#FFFDF5" fillOpacity={0.85} />
            <path d="M 24 34.5 V 36" stroke="#4C7338" strokeWidth={1.35} />
          </motion.g>

          {/* ACT 2 (18% -> 42%): Rotating lemon wheel + converging mint leaves */}
          <motion.g
            style={{
              opacity: leavesOpacity,
              x: leafLeftX,
            }}
          >
            <path
              d="M 16 146 C 9 142, 7 134, 12 128 C 16 133, 18 140, 16 146 Z"
              fill="#B9D9A7"
              fillOpacity={0.58}
              stroke="#4C7338"
              strokeWidth={1.25}
            />
          </motion.g>
          <motion.g
            style={{
              opacity: leavesOpacity,
              x: leafRightX,
            }}
          >
            <path
              d="M 32 146 C 39 142, 41 134, 36 128 C 32 133, 30 140, 32 146 Z"
              fill="#B9D9A7"
              fillOpacity={0.58}
              stroke="#4C7338"
              strokeWidth={1.25}
            />
          </motion.g>

          <motion.g
            style={{
              scale: sliceScale,
              opacity: sliceOpacity,
              rotate: prefersReduced ? 0 : sliceRotate,
              transformOrigin: '24px 134px',
            }}
          >
            <circle
              cx={24}
              cy={134}
              r={12.5}
              fill="#FFFDF5"
              stroke="#4C7338"
              strokeWidth={1.35}
            />
            <circle
              cx={24}
              cy={134}
              r={9.6}
              fill="#F9EC68"
              fillOpacity={0.48}
              stroke="#789B55"
              strokeWidth={0.9}
            />
            <g stroke="#4C7338" strokeWidth={0.95} strokeOpacity={0.85}>
              <path d="M 24 124.5 V 143.5" />
              <path d="M 14.5 134 H 33.5" />
              <path d="M 17.3 127.3 L 30.7 140.7" />
              <path d="M 30.7 127.3 L 17.3 140.7" />
            </g>
            <circle cx={24} cy={134} r={1.8} fill="#FFFDF5" stroke="#4C7338" strokeWidth={0.9} />
          </motion.g>

          {/* ACT 3 (42% -> 68%): 6 Journey stage nodes + live-synced droplet */}
          {STAGE_NODE_YS.map((cy, idx) => (
            <StageNode
              key={cy}
              cy={cy}
              index={idx}
              progress={progress}
              isActive={idx === activeStageIndex}
              pulseKey={stagePulseKey}
              prefersReduced={prefersReduced}
            />
          ))}

          <motion.g style={{ y: dropletY, opacity: dropletOpacity }}>
            {!prefersReduced && stagePulseKey > 0 && (
              <motion.circle
                key={`drop-pulse-${stagePulseKey}`}
                cx={24}
                cy={7}
                r={5}
                fill="#F9EC68"
                initial={{ r: 4, opacity: 0.7 }}
                animate={{ r: 12, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <path
              d="M 24 -2 C 24 -2, 29 5, 29 8.5 A 5 5 0 0 1 19 8.5 C 19 5, 24 -2, 24 -2 Z"
              fill="#F7E96B"
              stroke="#4C7338"
              strokeWidth={1.2}
            />
          </motion.g>

          {/* ACT 4 (68% -> 88%): Translucent ice cubes & rising bubbles */}
          <motion.g
            style={{
              x: cube1X,
              y: cube1Y,
              rotate: prefersReduced ? 0 : cube1Rotate,
              opacity: cube1Opacity,
              transformOrigin: '24px 0px',
            }}
          >
            <rect
              x={18.5}
              y={-5.5}
              width={11}
              height={11}
              rx={2.5}
              fill="#FFFFFF"
              fillOpacity={0.78}
              stroke="#4C7338"
              strokeWidth={1.2}
            />
            <path
              d="M 21 -2.5 H 25.5"
              stroke="#789B55"
              strokeWidth={0.9}
              strokeOpacity={0.65}
            />
          </motion.g>

          <motion.g
            style={{
              x: cube2X,
              y: cube2Y,
              rotate: prefersReduced ? 0 : cube2Rotate,
              opacity: cube2Opacity,
              transformOrigin: '24px 0px',
            }}
          >
            <rect
              x={19}
              y={-5}
              width={10}
              height={10}
              rx={2.4}
              fill="#FFFFFF"
              fillOpacity={0.78}
              stroke="#4C7338"
              strokeWidth={1.2}
            />
            <path
              d="M 21.5 2 L 25.5 -2"
              stroke="#789B55"
              strokeWidth={0.9}
              strokeOpacity={0.6}
            />
          </motion.g>

          <motion.g style={{ opacity: bubblesOpacity }}>
            <motion.circle
              cx={17}
              cy={0}
              r={2.1}
              fill="#FFFDF5"
              stroke="#789B55"
              strokeWidth={1}
              style={{ y: prefersReduced ? 356 : bubble1Y }}
            />
            <motion.circle
              cx={30.5}
              cy={0}
              r={1.6}
              fill="#F9EC68"
              fillOpacity={0.65}
              stroke="#4C7338"
              strokeWidth={0.9}
              style={{ y: prefersReduced ? 364 : bubble2Y }}
            />
            <motion.circle
              cx={25}
              cy={0}
              r={2.4}
              fill="#FFFDF5"
              stroke="#789B55"
              strokeWidth={1}
              style={{ y: prefersReduced ? 348 : bubble3Y }}
            />
          </motion.g>

          {/* ACT 5 (88% -> 100%): Minimalist LemonadeGlass filling to 85% */}
          <g>
            {/* Rim lemon wheel */}
            <motion.g
              style={{
                rotate: prefersReduced ? 0 : rimSliceRotate,
                transformOrigin: '32px 404px',
              }}
            >
              <circle
                cx={32}
                cy={403.5}
                r={6.2}
                fill="#F9EC68"
                fillOpacity={0.85}
                stroke="#2F5626"
                strokeWidth={1.2}
              />
              <path
                d="M 32 398.5 V 408.5 M 27 403.5 H 37"
                stroke="#2F5626"
                strokeWidth={0.85}
                strokeOpacity={0.7}
              />
            </motion.g>

            {/* Minimalist straw */}
            <path d="M 23.5 404 L 28.5 391.5" stroke="#2F5626" strokeWidth={1.35} />

            {/* Glass interior fill clipped to trapezoid */}
            <g clipPath={`url(#${glassClipId})`}>
              <motion.rect
                x={12}
                width={24}
                fill="#F7E96B"
                fillOpacity={0.88}
                style={{ y: liquidY, height: liquidHeight }}
              />
              <motion.line
                x1={13}
                x2={35}
                y1={liquidY}
                y2={liquidY}
                stroke="#E5CE38"
                strokeWidth={1.4}
                style={{ opacity: meniscusOpacity }}
              />
              {/* Tiny ice cube hints inside the glass */}
              <rect
                x={17.5}
                y={422}
                width={5.5}
                height={5.5}
                rx={1.3}
                transform="rotate(-10 20 424.5)"
                fill="#FFFFFF"
                fillOpacity={0.62}
                stroke="#4C7338"
                strokeOpacity={0.45}
                strokeWidth={0.85}
              />
              <rect
                x={24}
                y={430}
                width={5}
                height={5}
                rx={1.2}
                transform="rotate(12 26.5 432.5)"
                fill="#FFFFFF"
                fillOpacity={0.58}
                stroke="#4C7338"
                strokeOpacity={0.45}
                strokeWidth={0.85}
              />
            </g>

            {/* Glass outline */}
            <path
              d={GLASS_PATH}
              stroke="#2F5626"
              strokeWidth={1.35}
              fill="#FFFFFF"
              fillOpacity={0.18}
            />
          </g>
        </svg>
      </div>
    </aside>
  );
});
