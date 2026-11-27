import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGUAGE_SKILLS, TRIPLE_A_PHASES } from '../data/content';
import { usePrefersReducedMotion, useScrollScrub } from '../hooks/useScrollScrub';
import { computeChapterScrollTarget, resolveScrollChapter } from '../utils/scrollMath';

export function MethodologyScene() {
  const containerRef = useRef<HTMLElement | null>(null);
  const wordRef = useRef<HTMLHeadingElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [manualSkillId, setManualSkillId] = useState<string | null>(null);

  useEffect(() => {
    setManualSkillId(null);
  }, [activePhaseIndex]);

  const handleScroll = useCallback((p: number) => {
    const { activeIndex } = resolveScrollChapter(p, TRIPLE_A_PHASES.length);
    setActivePhaseIndex((prev) => (prev === activeIndex ? prev : activeIndex));

    if (wordRef.current) {
      const scale = p < 0.5 ? 0.96 + (p / 0.5) * 0.06 : 1.02 - ((p - 0.5) / 0.5) * 0.03;
      wordRef.current.style.transform = `scale(${scale.toFixed(4)})`;
    }
    if (railRef.current) {
      railRef.current.style.transform = `scaleX(${Math.max(0.06, p).toFixed(4)})`;
    }
  }, []);

  useScrollScrub(containerRef, handleScroll, 'sticky', prefersReduced);

  const jumpToPhase = (index: number) => {
    setActivePhaseIndex(index);
    const el = containerRef.current;
    if (!el || prefersReduced) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetY = computeChapterScrollTarget(
      sectionTop,
      el.offsetHeight,
      window.innerHeight,
      index,
      TRIPLE_A_PHASES.length,
    );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activePhase = TRIPLE_A_PHASES[activePhaseIndex];

  return (
    <section
      ref={containerRef}
      id="metodologia"
      data-section-theme="dark"
      aria-label="Metodología Triple A"
      className={`relative bg-[#0A0A0A] text-white ${prefersReduced ? 'py-16' : 'h-[240vh] lg:h-[260vh]'}`}
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br transition-colors duration-700 ${activePhase.accentBg} ${
          prefersReduced
            ? ''
            : 'sticky top-0 flex h-[100svh] items-center pt-16 pb-4 lg:h-auto lg:min-h-[100svh] lg:py-0'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-[var(--font-mono)] text-[11px] sm:text-xs font-medium tracking-[0.14em] tabular-nums text-white/50">
                  MOMENTO {activePhase.index} / 03
                </span>

                {/* Compact interactive chapter pills on mobile synced with sticky scroll */}
                <div
                  role="tablist"
                  aria-label="Etapas de metodología Triple A"
                  className="flex items-center gap-1.5 lg:hidden"
                >
                  {TRIPLE_A_PHASES.map((phase, pIdx) => {
                    const isActive = pIdx === activePhaseIndex;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => jumpToPhase(pIdx)}
                        className={`rounded-full border px-2.5 py-1 font-[var(--font-mono)] text-[10px] font-semibold tabular-nums transition-colors ${
                          isActive
                            ? phase.id === 'aprende-2'
                              ? 'border-[#CD0F11] bg-[#CD0F11] text-white'
                              : 'border-white bg-white text-[#0A0A0A]'
                            : 'border-white/20 bg-white/5 text-white/65'
                        }`}
                      >
                        {phase.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h2
                ref={wordRef}
                className={`mt-1.5 sm:mt-3 origin-left text-[clamp(2.55rem,11vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.05em] will-change-transform transition-colors duration-300 ${
                  activePhase.id === 'aprende-2' ? 'text-[#CD0F11]' : 'text-white'
                }`}
              >
                {activePhase.word}
              </h2>

              <p className="mt-2 sm:mt-4 lg:mt-5 max-w-[30ch] font-editorial text-[19px] sm:text-2xl lg:text-[30px] leading-[1.2] lg:leading-[1.24] text-white/95">
                {activePhase.subtitle}
              </p>

              <p className="mt-2 sm:mt-3 lg:mt-4 max-w-[44ch] text-[13px] sm:text-[15px] lg:text-[16px] leading-[1.5] lg:leading-[1.68] text-[#C6CEDF]">
                {activePhase.description}
              </p>

              <div className="mt-3.5 sm:mt-6 lg:mt-9 h-[2px] max-w-[380px] overflow-hidden bg-white/15">
                <div
                  ref={railRef}
                  style={{ transform: 'scaleX(0.06)' }}
                  className="h-full w-full origin-left bg-[#CD0F11] will-change-transform"
                />
              </div>
            </div>

            <div className="border-t border-white/12 pt-4 sm:pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-white/75">
                  Seis competencias integradas
                </h3>
                <span className="font-[var(--font-mono)] text-[11px] sm:text-xs tabular-nums text-white/45">
                  01 — 06
                </span>
              </div>

              <div className="mt-2.5 sm:mt-4 lg:mt-5 divide-y divide-white/10 border-y border-white/10">
                {LANGUAGE_SKILLS.map((skill, sIdx) => {
                  const isPhaseActive = skill.phase === activePhase.id;
                  const isOpen = isPhaseActive || manualSkillId === skill.id;
                  return (
                    <div
                      key={skill.id}
                      className={`py-2 sm:py-2.5 lg:py-3 transition-colors duration-300 ${
                        isPhaseActive ? 'bg-white/[0.03]' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setManualSkillId((prev) => (prev === skill.id ? null : skill.id))
                        }
                        aria-expanded={isOpen}
                        className="group flex w-full items-center justify-between gap-3 sm:gap-4 px-1.5 sm:px-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CD0F11]"
                      >
                        <div className="flex items-baseline gap-2.5 sm:gap-3.5 min-w-0">
                          <span
                            className={`font-[var(--font-mono)] text-[10px] sm:text-[11px] tabular-nums transition-colors duration-300 ${
                              isPhaseActive
                                ? 'text-[#FF6B6D] font-semibold'
                                : isOpen
                                  ? 'text-white/80'
                                  : 'text-white/40 group-hover:text-white/65'
                            }`}
                          >
                            0{sIdx + 1}
                          </span>
                          <span
                            className={`font-[var(--font-display)] text-[15px] sm:text-[17px] lg:text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                              isPhaseActive
                                ? 'text-[#FF6B6D]'
                                : isOpen
                                  ? 'text-white'
                                  : 'text-white/65 group-hover:text-white'
                            }`}
                          >
                            {skill.name}
                          </span>
                          <span
                            className={`text-[11px] sm:text-xs truncate transition-colors duration-300 ${
                              isPhaseActive
                                ? 'text-[#FF9E9F]'
                                : isOpen
                                  ? 'text-white/75'
                                  : 'text-white/40 group-hover:text-white/65'
                            }`}
                          >
                            {skill.spanishLabel}
                          </span>
                        </div>

                        <ChevronDown
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-300 ${
                            isOpen
                              ? 'rotate-180 text-[#FF6B6D]'
                              : 'text-white/40 group-hover:text-white/80'
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-1.5 sm:mt-2 lg:mt-2.5 pl-7 sm:pl-10 pr-3 sm:pr-4 pb-0.5 sm:pb-1">
                          <p className="max-w-[44ch] text-[12px] sm:text-[13.5px] leading-[1.45] sm:leading-[1.62] text-[#E4E9F5]">
                            {skill.summary}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
