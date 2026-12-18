import { LemonSliceIcon, MintLeafIcon, WaterDropIcon } from './BotanicalIcons';

export function SunlightBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Soft Komorebi dappled sunlight pools */}
      <div
        className="komorebi-drift absolute -top-28 -left-24 h-[34rem] w-[34rem] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(247, 233, 107, 0.36) 0%, rgba(255, 248, 217, 0.08) 62%, transparent 100%)',
        }}
      />
      <div
        className="komorebi-drift-slow absolute top-[32%] -right-32 h-[30rem] w-[30rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(185, 217, 167, 0.34) 0%, rgba(255, 253, 244, 0.06) 65%, transparent 100%)',
        }}
      />
      <div
        className="komorebi-drift absolute bottom-[8%] left-[12%] h-[26rem] w-[26rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(247, 233, 107, 0.25) 0%, transparent 70%)',
        }}
      />

      {/* Organic curved ribbon lines */}
      <svg
        className="absolute top-0 left-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-80 180C240 90 520 280 860 190C1140 116 1320 150 1520 95"
          stroke="#789B55"
          strokeWidth="1.5"
        />
        <path
          d="M-60 660C260 560 620 740 980 620C1220 540 1360 590 1520 540"
          stroke="#9B7955"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />
      </svg>

      {/* Subtle botanical lemon slices & leaves at page edges */}
      <LemonSliceIcon className="botanical-float-slow absolute top-24 right-[4%] h-40 w-40 text-citrus opacity-[0.08]" />
      <MintLeafIcon className="botanical-float absolute top-[46%] left-[2%] h-28 w-28 -rotate-12 text-citrus opacity-[0.08]" />
      <LemonSliceIcon className="botanical-float-slow absolute bottom-24 right-[6%] h-32 w-32 text-bark opacity-[0.07]" />

      {/* Delicate translucent water droplets */}
      <WaterDropIcon className="droplet-drift absolute top-[22%] left-[8%] h-5 w-5 text-citrus opacity-25" />
      <WaterDropIcon className="droplet-drift-delayed absolute top-[62%] right-[9%] h-4 w-4 text-citrus opacity-20" />
      <div className="droplet-drift absolute top-[35%] right-[16%] h-2.5 w-2.5 rounded-full border border-mint/70 bg-white/60" />
      <div className="droplet-drift-delayed absolute bottom-[26%] left-[15%] h-2 w-2 rounded-full border border-lemon/80 bg-white/70" />
    </div>
  );
}
