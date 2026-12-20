import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { JourneyData, JourneyStage } from '../../data/portfolioData';
import { cn } from '../../lib/utils';
import { FloatingCitrus } from '../FloatingCitrusLayer';
import { SectionStickers } from '../SummerStickersLayer';
import { BlurText } from '../ui/BlurText';
import { CitrusGridPattern } from '../ui/CitrusGridPattern';
import { CitrusRipple } from '../ui/CitrusRipple';
import { Magnet } from '../ui/Magnet';
import { ReportModal } from '../ReportModal';

interface JourneySectionProps {
  journey: JourneyData;
  onModalOpenChange?: (isOpen: boolean) => void;
  onStageSwitch?: (stageIndex: number) => void;
}

const STAGE_TINTS = [
  'rgba(249, 236, 104, 0.28)',
  'rgba(185, 224, 168, 0.28)',
  'rgba(255, 228, 122, 0.30)',
  'rgba(176, 222, 184, 0.28)',
  'rgba(252, 234, 114, 0.32)',
  'rgba(196, 228, 162, 0.30)',
];

export function JourneySection({
  journey,
  onModalOpenChange,
  onStageSwitch,
}: JourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchCount, setSwitchCount] = useState(0);
  const [modalStage, setModalStage] = useState<JourneyStage | null>(null);
  const prefersReduced = useReducedMotion();

  const activeStage = journey.stages[activeIndex] ?? journey.stages[0];
  const stageTint = STAGE_TINTS[activeIndex % STAGE_TINTS.length];

  const handleSelectStage = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setSwitchCount((c) => c + 1);
    onStageSwitch?.(index);
  };

  const openModal = (stage: JourneyStage) => {
    setModalStage(stage);
    onModalOpenChange?.(true);
  };

  const closeModal = () => {
    setModalStage(null);
    onModalOpenChange?.(false);
  };

  const summaryItems = [
    { label: 'Mục tiêu', content: activeStage.summary.goal },
    { label: 'Quá trình thực hiện', content: activeStage.summary.process },
    { label: 'Điều đáng nhớ nhất', content: activeStage.summary.memorable },
    { label: 'Giá trị mình mang theo', content: activeStage.summary.takeaway },
  ];

  return (
    <section
      id="hanh-trinh"
      aria-labelledby="journey-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-citrus-cream py-24 sm:py-28"
    >
      {/* Architectural notebook grid with soft citron accent cells */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <CitrusGridPattern width={48} height={48} numSquares={24} maxOpacity={0.34} />
      </div>
      <SectionStickers section="journey" />

      {/* Subtle per-stage sunlit accent shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[32rem] w-[32rem] rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${stageTint} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section index header */}
        <div className="flex items-baseline justify-between gap-4 border-t border-hairline pt-6">
          <span className="tabular-index text-xs tracking-[0.16em] text-olive">
            03 / HÀNH TRÌNH
          </span>
          <span className="hidden text-xs text-ink-subtle sm:inline">
            06 chặng thực hành
          </span>
        </div>

        {/* Heading + Lead Quote + Spring-bouncing HD Lemon Splash in open top-right margin */}
        <div className="relative mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BlurText
              as="h2"
              id="journey-heading"
              text={journey.sectionTitle}
              className="font-display text-3xl font-light tracking-[-0.025em] text-ink sm:text-5xl"
            />
          </div>
          <p className="font-display text-base font-light italic leading-relaxed text-ink-muted lg:col-span-5 lg:text-lg">
            &ldquo;{journey.leadQuote}&rdquo;
          </p>
          <div className="hidden justify-end lg:col-span-2 lg:flex">
            <FloatingCitrus
              asset="lemon-splash.png"
              yRange={[12, -16]}
              rotateRange={[-4, 6]}
              bounceKey={switchCount}
              className="w-24 xl:w-28"
              imgClassName="drop-shadow-[0_14px_24px_rgba(76,115,56,0.20)]"
            />
          </div>
        </div>

        {/* Asymmetric 12-column editorial index + dossier reader */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 columns: Hairline Editorial Index */}
          <div
            role="tablist"
            aria-label="Sáu chặng học tập"
            className="divide-y divide-hairline border-y border-hairline lg:col-span-4"
          >
            {journey.stages.map((stage, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${stage.id}`}
                  id={`tab-${stage.id}`}
                  onClick={() => handleSelectStage(index)}
                  className={cn(
                    'group flex w-full items-center justify-between gap-4 px-4 py-4.5 text-left transition-colors duration-200',
                    isActive
                      ? 'bg-orchard text-sunlight'
                      : 'bg-transparent text-ink hover:bg-white/75'
                  )}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={cn(
                        'tabular-index text-xs tracking-[0.12em]',
                        isActive ? 'text-citron' : 'text-ink-subtle'
                      )}
                    >
                      {stage.number}
                    </span>
                    <span className="text-[15px] font-normal">
                      {stage.shortTitle}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 w-1.5 shrink-0 rounded-full transition-opacity duration-200',
                      isActive
                        ? 'bg-citron opacity-100'
                        : 'bg-olive opacity-0 group-hover:opacity-65'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 8 columns: Crisp sunlit architectural dossier sheet with reactive citrus ripple */}
          <div className="relative lg:col-span-8">
            <CitrusRipple
              pulseKey={switchCount}
              mainCircleSize={340}
              numCircles={6}
              className="-inset-x-20 -inset-y-16 z-0 sm:-inset-x-24 sm:-inset-y-20"
            />
            <motion.article
              key={activeStage.id}
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 rounded-md border border-[#3E632C]/16 bg-[#FFFDF6]/94 p-7 shadow-[0_14px_38px_-16px_rgba(31,74,35,0.14)] backdrop-blur-md sm:p-10"
            >
              {/* Dossier meta row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
                <span className="tabular-index text-xs font-medium tracking-[0.14em] text-olive uppercase">
                  Chặng {activeStage.number}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle">
                  {activeStage.tools.map((tool, i) => (
                    <span key={tool} className="inline-flex items-center gap-3">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-hairline-strong">
                          /
                        </span>
                      )}
                      <span>{tool}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Stage title & real assignment title */}
              <h3 className="mt-6 font-display text-2xl font-normal tracking-[-0.02em] text-ink sm:text-3xl">
                {activeStage.shortTitle}
              </h3>
              <p className="mt-2 text-sm font-medium text-olive sm:text-[15px]">
                {activeStage.assignmentTitle}
              </p>

              {/* 4 structured subsections separated by quiet hairlines */}
              <div className="mt-8 divide-y divide-hairline border-t border-hairline">
                {summaryItems.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <h4 className="text-[11px] font-medium tracking-[0.12em] text-olive uppercase sm:col-span-4 sm:pt-1">
                      {item.label}
                    </h4>
                    <p className="text-sm leading-[1.8] text-ink-muted sm:col-span-8 sm:text-[15px]">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Editorial CTA wrapped in subtle Magnet */}
              <div className="mt-8 border-t border-hairline pt-7">
                <Magnet padding={40} magnetStrength={4.5} maxOffset={5}>
                  <button
                    type="button"
                    onClick={() => openModal(activeStage)}
                    className="group inline-flex items-center gap-2.5 rounded-sm bg-orchard px-6 py-3 text-sm font-normal tracking-[0.02em] text-sunlight transition-colors duration-200 hover:bg-orchard-mid"
                  >
                    <span>Xem chi tiết báo cáo</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </button>
                </Magnet>
              </div>
            </motion.article>
          </div>
        </div>
      </div>

      {/* Magazine Reading Sheet Modal */}
      <ReportModal stage={modalStage} onClose={closeModal} />
    </section>
  );
}
