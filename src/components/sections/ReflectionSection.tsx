import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  BookOpen,
  Compass,
  Handshake,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { DigitalSkill, ReflectionData } from '../../data/portfolioData';
import { FloatingCitrus } from '../FloatingCitrusLayer';
import { SectionStickers } from '../SummerStickersLayer';
import { BlurText } from '../ui/BlurText';
import { Highlighter } from '../ui/Highlighter';
import { MagicCard } from '../ui/MagicCard';
import { SummerWaves } from '../ui/SummerWaves';

interface ReflectionSectionProps {
  reflection: ReflectionData;
}

function renderSkillIcon(iconKey: DigitalSkill['iconKey']) {
  const props = { size: 18, strokeWidth: 1.25, className: 'text-olive shrink-0' };
  switch (iconKey) {
    case 'search':
      return <Search {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'message':
      return <MessageCircle {...props} />;
    case 'users':
      return <Handshake {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'book':
      return <BookOpen {...props} />;
  }
}

export function ReflectionSection({ reflection }: ReflectionSectionProps) {
  const closingRef = useRef<HTMLDivElement>(null);
  const prefersReduced = !!useReducedMotion();

  const { scrollYProgress: closingProgress } = useScroll({
    target: closingRef,
    offset: ['start end', 'center center'],
  });
  const smoothClosing = useSpring(closingProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });
  const closingScale = useTransform(smoothClosing, [0, 1], [0.95, 1]);
  const closingY = useTransform(smoothClosing, [0, 1], [24, 0]);
  const closingOpacity = useTransform(smoothClosing, [0, 1], [0.85, 1]);

  return (
    <section
      id="nhin-lai"
      aria-labelledby="reflection-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-ice-frost pt-24 pb-28 sm:pt-28 sm:pb-32"
    >
      {/* Sticky WebGL2 viewport-sized SummerWaves spanning all 5 blocks at 60 FPS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <SummerWaves
            lineColor="#789B55"
            accentColor="#B9D9A7"
            spacing={16}
            lineWidth={1.25}
            rotation={-12}
            amplitude={26}
            scale={1.15}
            twist={0.85}
            speed={0.35}
            fade={0.35}
            opacity={0.32}
            lightMode={true}
            dpr={1.5}
          />
        </div>
      </div>

      <SectionStickers section="reflection" />

      {/* Subtle cool frosted mint & sunlight ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-10%] h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(206, 238, 198, 0.35) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-24 px-6 lg:px-8">
        {/* Section index header */}
        <div>
          <div className="flex items-baseline justify-between gap-4 border-t border-hairline pt-6">
            <span className="tabular-index text-xs tracking-[0.16em] text-olive">
              04 / NHÌN LẠI
            </span>
            <span className="hidden text-xs text-ink-subtle sm:inline">
              Chuyển biến &amp; Đúc kết
            </span>
          </div>

          <BlurText
            as="h2"
            id="reflection-heading"
            text={reflection.sectionTitle}
            className="mt-6 font-display text-3xl font-light tracking-[-0.025em] text-ink sm:text-5xl"
          />

          {/* Block 1: Before vs Now — Frosted Ice Glass split */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Before */}
            <MagicCard
              className="ice-glass rounded-xl p-8 sm:p-10"
              gradientColor="rgba(249, 236, 104, 0.14)"
              gradientSize={280}
            >
              <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-ink-subtle uppercase">
                <span>BEFORE</span>
                <span>{reflection.firstDay.subtitle}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-normal text-ink">
                {reflection.firstDay.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.firstDay.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                {reflection.firstDay.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span className="tabular-index text-[11px] text-ink-subtle">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MagicCard>

            {/* Now */}
            <MagicCard
              className="ice-glass rounded-xl bg-white/80 p-8 ring-1 ring-olive/15 sm:p-10"
              gradientColor="rgba(249, 236, 104, 0.18)"
              gradientSize={280}
            >
              <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-olive uppercase">
                <span className="font-medium">NOW</span>
                <span>{reflection.presentDay.subtitle}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-normal text-ink">
                {reflection.presentDay.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.presentDay.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                {reflection.presentDay.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-ink"
                  >
                    <span className="tabular-index text-[11px] text-olive">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MagicCard>
          </div>
        </div>

        {/* Block 2: "Dấu ấn học tập" — 3x2 Frosted Ice Glass Grid */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
              {reflection.skillsTitle}
            </h3>
            <span className="tabular-index text-xs tracking-[0.12em] text-ink-subtle uppercase">
              06 năng lực số
            </span>
          </div>

          <div className="ice-glass mt-8 overflow-hidden rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {reflection.digitalSkills.map((skill, index) => (
                <MagicCard
                  key={skill.id}
                  className="border-r border-b border-hairline p-7 transition-colors duration-200 hover:bg-white/60"
                  gradientColor="rgba(249, 236, 104, 0.14)"
                  gradientSize={240}
                >
                  <div className="flex items-center justify-between">
                    {renderSkillIcon(skill.iconKey)}
                    <span className="tabular-index text-[11px] tracking-[0.14em] text-ink-subtle">
                      0{index + 1}
                    </span>
                  </div>
                  <h4 className="mt-5 font-display text-lg font-normal leading-snug text-ink">
                    {skill.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-[1.75] text-ink-muted">
                    {skill.description}
                  </p>
                </MagicCard>
              ))}
            </div>
          </div>
        </div>

        {/* Block 3: Swiss Minimal Table — "Những người bạn AI đồng hành" */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
              {reflection.aiTableTitle}
            </h3>
            <span className="text-xs text-ink-subtle sm:hidden">
              Vuốt ngang để xem đầy đủ
            </span>
          </div>

          <div className="ice-glass mt-8 overflow-x-auto rounded-xl px-6 py-2 sm:px-8">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/25 text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                  <th scope="col" className="py-4 pr-6">
                    Công cụ AI
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Vai trò
                  </th>
                  <th scope="col" className="py-4 pl-6">
                    Ứng dụng nổi bật
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashed divide-hairline-strong">
                {reflection.aiCompanions.map((tool, index) => (
                  <tr
                    key={tool.name}
                    className="align-top transition-colors duration-200 hover:bg-sunlight/70"
                  >
                    <td className="py-5 pr-6 whitespace-nowrap">
                      <span className="inline-flex items-baseline gap-3">
                        <span className="tabular-index text-[11px] text-ink-subtle">
                          0{index + 1}
                        </span>
                        <span className="font-display text-base font-normal text-ink">
                          {tool.name}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-olive">
                      {tool.role}
                    </td>
                    <td className="py-5 pl-6 text-sm leading-[1.75] text-ink-muted">
                      {tool.highlight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Block 4: "Quá trình hoàn thiện Portfolio" — 2 clean columns */}
        <div>
          <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
            {reflection.processTitle}
          </h3>
          <div className="mt-8 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
            <article className="py-8 md:pr-10 lg:pr-12">
              <span className="tabular-index text-[11px] tracking-[0.14em] text-olive uppercase">
                01 · Tâm đắc
              </span>
              <h4 className="mt-3 font-display text-xl font-normal text-ink">
                {reflection.mostValued.title}
              </h4>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.mostValued.content}
              </p>
            </article>

            <article className="py-8 md:pl-10 lg:pl-12">
              <span className="tabular-index text-[11px] tracking-[0.14em] text-olive uppercase">
                02 · Thử thách
              </span>
              <h4 className="mt-3 font-display text-xl font-normal text-ink">
                {reflection.challenges.title}
              </h4>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.challenges.content}
              </p>
            </article>
          </div>
        </div>

        {/* Block 5: Sunlit Pull-Quote ("Lời kết") with subtle scroll-linked expansion & opposing citrus parallax */}
        <div ref={closingRef}>
          <motion.article
            style={
              prefersReduced
                ? undefined
                : {
                    scale: closingScale,
                    y: closingY,
                    opacity: closingOpacity,
                  }
            }
            className="relative overflow-hidden rounded-2xl border border-white/85 bg-[#FDF5B8]/65 px-7 py-14 text-center shadow-[0_14px_40px_-18px_rgba(76,115,56,0.14)] backdrop-blur-md will-change-transform sm:px-14 sm:py-16 md:px-28"
          >
            {/* Top-left HD Lemon Slice — opposing parallax upward */}
            <FloatingCitrus
              asset="lemon-slice.png"
              yRange={[20, -22]}
              rotateRange={[-12, 18]}
              className="absolute top-4 left-4 z-[5] hidden w-20 opacity-90 md:block lg:top-5 lg:left-6 lg:w-24"
            />

            {/* Bottom-right HD Ice Cube — opposing parallax downward */}
            <FloatingCitrus
              asset="ice-cube.png"
              yRange={[-18, 22]}
              rotateRange={[10, -12]}
              className="absolute right-4 bottom-4 z-[5] hidden w-18 opacity-90 md:block lg:right-6 lg:bottom-5 lg:w-22"
            />

            <div className="relative z-10">
              <span className="text-[11px] font-medium tracking-[0.2em] text-olive uppercase">
                {reflection.closingTitle}
              </span>
              <blockquote className="mx-auto mt-6 max-w-2xl font-display text-2xl font-light italic leading-[1.55] text-ink sm:text-3xl">
                &ldquo;Just like a fresh summer breeze, every new experience
                brings new energy. Mỗi bài học, mỗi thử thách đều là một cơ hội để
                mình làm mới bản thân và tiến gần hơn đến{' '}
                <Highlighter color="rgba(255, 255, 255, 0.72)" delay={0.2}>
                  phiên bản tốt nhất
                </Highlighter>{' '}
                của chính mình.&rdquo;
              </blockquote>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
