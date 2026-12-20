import type { AboutData } from '../../data/portfolioData';
import { FloatingCitrus } from '../FloatingCitrusLayer';
import { SectionStickers } from '../SummerStickersLayer';
import { BlurText } from '../ui/BlurText';
import { BotanicalDotPattern } from '../ui/BotanicalDotPattern';
import { BotanicalTopography } from '../ui/BotanicalTopography';
import { KomorebiShadows } from '../ui/KomorebiShadows';
import { OrganicSectionDivider } from '../ui/OrganicSectionDivider';

interface AboutSectionProps {
  about: AboutData;
}

export function AboutSection({ about }: AboutSectionProps) {
  const [leadParagraph, ...restParagraphs] = about.introParagraphs;

  return (
    <section
      id="minh-la-ai"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 bg-mint-cream"
    >
      {/* Main editorial sheet on Crisp Mint Cream (#F4FAF0) with botanical dot grid */}
      <div className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
          <BotanicalDotPattern color="#466B34" opacity={0.26} spacing={24} radius={1.35} />
        </div>
        <SectionStickers section="about" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
        {/* Section index header */}
        <div className="flex items-baseline justify-between gap-4 border-t border-hairline pt-6">
          <span className="tabular-index text-xs tracking-[0.16em] text-olive">
            02 / MÌNH LÀ AI
          </span>
          <span className="hidden text-xs text-ink-subtle sm:inline">
            Giới thiệu &amp; Định hướng
          </span>
        </div>

        <BlurText
          as="h2"
          id="about-heading"
          text={about.sectionTitle}
          className="mt-6 font-display text-3xl font-light tracking-[-0.025em] text-ink sm:text-5xl"
        />

        {/* Two-column editorial layout — zero wrapper cards */}
        <div className="mt-14 grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 columns: Sticky intro monograph */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <h3 className="font-display text-2xl font-normal text-ink">
              {about.greetingTitle.replace(/!$/, '')}
            </h3>

            <div className="mt-6 max-w-[44ch] space-y-5">
              {leadParagraph && (
                <p className="font-display text-lg font-light leading-relaxed text-ink sm:text-xl">
                  {leadParagraph}
                </p>
              )}
              {restParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.8] text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right 7 columns: Values crosshair grid + Goals hairline list */}
          <div className="space-y-16 lg:col-span-7">
            {/* "Mình tin vào…" — 2x2 architectural crosshair grid */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.14em] text-olive uppercase">
                {about.valuesTitle}
              </h3>

              <div className="mt-6 grid grid-cols-1 border-t border-hairline sm:grid-cols-2">
                {about.values.map((value, index) => (
                  <div
                    key={value.id}
                    className={[
                      'border-b border-hairline py-6 sm:py-7',
                      index % 2 === 0 ? 'sm:border-r sm:pr-8' : 'sm:pl-8',
                    ].join(' ')}
                  >
                    <span className="tabular-index text-[11px] tracking-[0.14em] text-ink-subtle">
                      0{index + 1}
                    </span>
                    <h4 className="mt-2 font-display text-xl font-normal text-ink">
                      {value.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* "Mình đang hướng tới…" — 5-row hairline list */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.14em] text-olive uppercase">
                {about.goalsTitle}
              </h3>

              <ol className="mt-6 divide-y divide-hairline border-y border-hairline">
                {about.goals.map((goal, index) => (
                  <li
                    key={index}
                    className="group flex items-baseline gap-6 py-4.5 transition-colors duration-200 hover:bg-white/55"
                  >
                    <span className="tabular-index w-7 shrink-0 text-xs tracking-[0.12em] text-ink-subtle transition-colors group-hover:text-olive">
                      0{index + 1}
                    </span>
                    <span className="flex flex-1 items-center gap-3 text-[15px] leading-relaxed text-ink transition-transform duration-200 group-hover:translate-x-1">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-olive opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <span>{goal}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed Sunlit Lemon Orchard Green Mission Band (replaces dark charcoal) */}
      <div
        className="relative overflow-hidden text-sunlight"
        style={{
          background:
            'linear-gradient(135deg, #1F4A23 0%, #3A6E31 60%, #568C3B 100%)',
        }}
      >
        {/* Seamless top organic wave carving Mission gradient with #F4FAF0 */}
        <OrganicSectionDivider
          position="top"
          fill="#F4FAF0"
          variant="sway"
          className="absolute inset-x-0 top-0 z-[6] -mt-px"
        />

        {/* Organic topographic contour lines & filtered orchard light */}
        <BotanicalTopography className="opacity-[0.30]" />
        <KomorebiShadows variant="mission" />

        {/* Diagonal warm sunbeam glow (#F9EC68/20) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-4%] h-[28rem] w-[34rem] rotate-12 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(249, 236, 104, 0.22) 0%, transparent 70%)',
          }}
        />

        {/* Scroll-rotating HD Lemon Slice tucked cleanly above bottom wave on xl+ */}
        <FloatingCitrus
          asset="lemon-slice.png"
          yRange={[20, -24]}
          rotateRange={[0, 75]}
          className="absolute right-16 bottom-2 z-[5] hidden w-28 opacity-90 xl:block"
          imgClassName="drop-shadow-[0_22px_34px_rgba(16,42,18,0.38)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left mission narrative */}
            <div className="lg:col-span-5">
              <span className="text-[11px] font-medium tracking-[0.18em] text-citron uppercase">
                {about.missionTitle}
              </span>
              <p className="mt-5 font-display text-2xl font-light leading-relaxed text-white sm:text-[1.7rem]">
                {about.missionIntro}
              </p>
            </div>

            {/* Right 2x2 hairline grid in crisp warm ivory/24 */}
            <div className="grid grid-cols-1 border-t border-white/24 sm:grid-cols-2 lg:col-span-7">
              {about.missionPoints.map((point, index) => (
                <div
                  key={index}
                  className={[
                    'border-b border-white/24 py-6',
                    index % 2 === 0 ? 'sm:border-r sm:pr-7' : 'sm:pl-7',
                  ].join(' ')}
                >
                  <span className="tabular-index text-xs font-medium tracking-[0.14em] text-citron">
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/92">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Seamless bottom organic wave carving Mission gradient into Citrus Cream (#FFFBE6) */}
        <OrganicSectionDivider
          position="bottom"
          fill="#FFFBE6"
          variant="gentle"
          flipX
          className="absolute inset-x-0 bottom-0 z-[6] -mb-px"
        />
      </div>
    </section>
  );
}
