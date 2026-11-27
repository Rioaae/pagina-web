import { useCallback, useRef, useState } from 'react';
import { BookOpen, Layers, Users } from 'lucide-react';
import worldMapSilhouette from '../assets/images/world_map_silhouette_1795758047013.jpg';
import { LEARNING_EXPERIENCE_STAGES } from '../data/content';
import { usePrefersReducedMotion, useScrollScrub } from '../hooks/useScrollScrub';
import { clamp01, computeChapterScrollTarget, resolveScrollChapter } from '../utils/scrollMath';

const STAGE_ICONS = [Users, BookOpen, Layers] as const;

export function LearningExperienceScene() {
  const bridgeRef = useRef<HTMLDivElement | null>(null);
  const bridgeLightRef = useRef<HTMLDivElement | null>(null);
  const bridgeTitleRef = useRef<HTMLDivElement | null>(null);

  const containerRef = useRef<HTMLElement | null>(null);
  const deviceRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  // Smooth Apple-style dark-to-light atmospheric bridge entering from Storytelling Beat 4
  const handleBridgeScroll = useCallback((p: number) => {
    const eased = 1 - Math.pow(1 - clamp01(p), 3);
    if (bridgeLightRef.current) {
      const opacity = 0.52 + eased * 0.48;
      const scale = 0.93 + eased * 0.07;
      const radius = Math.round((1 - eased) * 44);
      bridgeLightRef.current.style.opacity = opacity.toFixed(3);
      bridgeLightRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      bridgeLightRef.current.style.borderTopLeftRadius = `${radius}px`;
      bridgeLightRef.current.style.borderTopRightRadius = `${radius}px`;
    }
    if (bridgeTitleRef.current) {
      const lift = (1 - eased) * 28;
      const opacity = 0.35 + eased * 0.65;
      bridgeTitleRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
      bridgeTitleRef.current.style.opacity = opacity.toFixed(3);
    }
  }, []);

  useScrollScrub(bridgeRef, handleBridgeScroll, 'enter', prefersReduced);

  // Scroll-scrubbed hardware glide inside the airy Learning Ecosystem stage (mobile & desktop)
  const handleScroll = useCallback((p: number) => {
    const { activeIndex } = resolveScrollChapter(p, LEARNING_EXPERIENCE_STAGES.length);
    setActiveStageIndex((prev) => (prev === activeIndex ? prev : activeIndex));

    if (deviceRef.current) {
      const isCompact = window.innerWidth < 1024;
      const rotateX = isCompact ? 5 - p * 5 : 10 - p * 10;
      const rotateY = isCompact ? -3 + p * 6 : -8 + p * 12;
      const scale = isCompact ? 0.96 + p * 0.04 : 0.95 + p * 0.07;
      const translateY = isCompact ? 10 - p * 16 : 16 - p * 26;
      deviceRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    }
  }, []);

  useScrollScrub(containerRef, handleScroll, 'sticky', prefersReduced);

  const jumpToStage = (index: number) => {
    setActiveStageIndex(index);
    const el = containerRef.current;
    if (!el || prefersReduced) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetY = computeChapterScrollTarget(
      sectionTop,
      el.offsetHeight,
      window.innerHeight,
      index,
      LEARNING_EXPERIENCE_STAGES.length,
    );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const currentStage = LEARNING_EXPERIENCE_STAGES[activeStageIndex];
  const ActiveIcon = STAGE_ICONS[activeStageIndex] ?? Users;

  return (
    <div id="experiencia" className="scroll-mt-16">
      {/* Dark atmospheric breath right after "Construye tu propio camino." */}
      <div
        data-section-theme="dark"
        aria-hidden="true"
        className="h-8 sm:h-12 bg-gradient-to-b from-[#0A0A0A] to-[#111726]"
      />

      {/* Seamless Cinematic Dark-to-Light Transition Bridge */}
      <div
        ref={bridgeRef}
        data-section-theme="light"
        className="relative flex min-h-[270px] sm:min-h-[350px] lg:min-h-[400px] items-center overflow-hidden bg-gradient-to-b from-[#111726] via-[#2B3448] to-[#F5F5F7] py-16 sm:py-24"
      >
        {/* Expanding luminous studio sheet synchronized with scroll entrance */}
        <div
          ref={bridgeLightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-0 overflow-hidden bg-gradient-to-b from-white via-[#F5F5F7] to-[#F5F5F7] will-change-transform"
          style={{ opacity: 1 }}
        >
          {/* Prominent refined gray world map silhouette visible on both mobile and desktop */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <img
              src={worldMapSilhouette}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[260px] w-[155%] max-w-none select-none object-cover object-center opacity-[0.22] grayscale contrast-125 mix-blend-multiply sm:w-[116%] sm:object-contain lg:w-full lg:max-w-[1440px] lg:scale-[1.12]"
            />
          </div>
        </div>

        <div
          ref={bridgeTitleRef}
          className="relative z-10 mx-auto max-w-[860px] px-5 text-center sm:px-6 will-change-transform"
        >
          <p className="text-[13px] font-semibold tracking-[0.1em] text-[#CD0F11]">
            Experiencia de aprendizaje
          </p>
          <h2 className="mt-3 text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
            Un ecosistema diseñado para que el inglés{' '}
            <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
              suceda.
            </span>
          </h2>
        </div>
      </div>

      {/* Main Airy Interactive Ecosystem Showcase (sticky scroll on mobile & desktop) */}
      <section
        ref={containerRef}
        data-section-theme="light"
        aria-label="Ecosistema de aprendizaje All American English"
        className={`relative bg-[#F5F5F7] text-[#0A0A0A] ${prefersReduced ? 'pb-16 pt-8' : 'h-[215vh] lg:h-[225vh]'}`}
      >
        <div
          className={`${
            prefersReduced
              ? ''
              : 'sticky top-0 flex h-[100svh] items-center overflow-hidden pt-16 pb-4 lg:h-auto lg:min-h-[100svh] lg:py-0'
          }`}
        >
          <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-6 lg:px-8">
            <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
              {/* Left column: Minimal Swiss/Apple hairline accordion */}
              <div>
                <div className="divide-y divide-black/10 border-y border-black/10">
                  {LEARNING_EXPERIENCE_STAGES.map((stage, idx) => {
                    const isSelected = idx === activeStageIndex;
                    return (
                      <div key={stage.id} className="py-2.5 sm:py-4 lg:py-6">
                        <button
                          type="button"
                          onClick={() => jumpToStage(idx)}
                          aria-expanded={isSelected}
                          className="group flex w-full items-baseline justify-between gap-3 sm:gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CD0F11]"
                        >
                          <div className="flex items-baseline gap-3 sm:gap-4">
                            <span
                              className={`font-[var(--font-mono)] text-[11px] sm:text-xs font-medium tabular-nums transition-colors ${
                                isSelected ? 'text-[#CD0F11]' : 'text-[#8C93A3]'
                              }`}
                            >
                              {stage.step}
                            </span>
                            <h3
                              className={`font-[var(--font-display)] text-[16px] sm:text-xl lg:text-[23px] font-bold tracking-[-0.025em] transition-colors ${
                                isSelected
                                  ? 'text-[#0A0A0A]'
                                  : 'text-[#0A0A0A]/45 group-hover:text-[#0A0A0A]/80'
                              }`}
                            >
                              {stage.title}
                            </h3>
                          </div>
                        </button>

                        {isSelected && (
                          <div className="mt-1.5 sm:mt-2.5 lg:mt-3 pl-7 sm:pl-9">
                            <p className="max-w-[42ch] text-[12.5px] sm:text-[14px] lg:text-[15px] leading-[1.48] sm:leading-[1.68] text-[#525866]">
                              {stage.description}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right column: Transforming Apple-style floating studio display */}
              <div className="[perspective:1500px]">
                <div
                  ref={deviceRef}
                  className="relative mx-auto w-full max-w-[620px] will-change-transform"
                >
                  <div className="rounded-[24px] lg:rounded-[32px] border border-black/12 bg-[#111318] p-2.5 sm:p-3.5 lg:p-4 shadow-[0_28px_70px_rgba(17,30,76,0.16)] lg:shadow-[0_36px_90px_rgba(17,30,76,0.16)]">
                    <div className="mb-2 sm:mb-3 flex items-center justify-between px-2">
                      <span className="text-[10px] sm:text-[11px] font-medium text-white/50">
                        All American English · Entorno Académico
                      </span>
                      <span className="font-[var(--font-mono)] text-[10px] sm:text-[11px] tabular-nums text-white/40">
                        {currentStage.step} / 03
                      </span>
                    </div>

                    <div className="overflow-hidden rounded-[18px] lg:rounded-[22px] bg-gradient-to-br from-[#111E4C] via-[#0D1637] to-[#0A0A0A] p-4 sm:p-6 lg:p-8 text-white">
                      <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-4 border-b border-white/10 pb-3.5 sm:pb-5 lg:pb-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                            <ActiveIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-[11px] sm:text-xs text-white/55">{currentStage.kicker}</p>
                            <h4 className="mt-0.5 text-[15px] sm:text-lg lg:text-xl font-bold tracking-tight text-white">
                              {currentStage.screenTitle}
                            </h4>
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <div className="text-[10px] sm:text-[11px] text-white/55">
                            {currentStage.screenMetricLabel}
                          </div>
                          <div className="mt-0.5 font-[var(--font-mono)] text-xs sm:text-sm font-semibold tabular-nums text-[#FF7B7D]">
                            {currentStage.screenMetricValue}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 sm:mt-4 divide-y divide-white/10">
                        {currentStage.screenModules.map((mod, mIdx) => (
                          <div
                            key={mod.label}
                            className="flex items-center justify-between gap-3 sm:gap-4 py-2.5 sm:py-3.5 lg:py-4"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2.5 sm:gap-3">
                                <span className="font-[var(--font-mono)] text-[10px] sm:text-[11px] tabular-nums text-white/40">
                                  0{mIdx + 1}
                                </span>
                                <span className="text-[13px] sm:text-sm font-semibold text-white">
                                  {mod.label}
                                </span>
                              </div>
                              <p className="mt-0.5 sm:mt-1 pl-6 sm:pl-7 text-[11px] sm:text-xs leading-snug sm:leading-relaxed text-white/60">
                                {mod.detail}
                              </p>
                            </div>
                            <span className="text-[11px] sm:text-xs font-medium text-white/75 whitespace-nowrap shrink-0">
                              {mod.status}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 sm:mt-5 border-t border-white/10 pt-3 sm:pt-5">
                        <div className="flex items-center justify-between text-[11px] sm:text-xs text-white/55">
                          <span>Progresión continua</span>
                          <span className="font-[var(--font-mono)] tabular-nums text-white/85">
                            A1 → C2
                          </span>
                        </div>
                        <div className="mt-2 sm:mt-3 grid grid-cols-3 gap-2">
                          {LEARNING_EXPERIENCE_STAGES.map((st, sIdx) => (
                            <div
                              key={st.id}
                              className="h-1 overflow-hidden rounded-full bg-white/15"
                            >
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  sIdx <= activeStageIndex
                                    ? 'w-full bg-[#CD0F11]'
                                    : 'w-0 bg-transparent'
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
