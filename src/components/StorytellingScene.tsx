import { useCallback, useRef, useState } from 'react';
import { STORY_BEATS } from '../data/content';
import { usePrefersReducedMotion, useScrollScrub } from '../hooks/useScrollScrub';
import { clamp01, computeChapterScrollTarget, resolveScrollChapter } from '../utils/scrollMath';
import { MediaFrame } from './MediaFrame';

export function StorytellingScene() {
  const containerRef = useRef<HTMLElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const applyBeatStyles = useCallback((p: number) => {
    const { activeIndex: nextIdx } = resolveScrollChapter(p, STORY_BEATS.length);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, p).toFixed(4)})`;
    }

    // Strictly non-overlapping text opacity windows guarantee zero headline ghosting:
    // Beat 0 text: 0.00..0.235 | Beat 1 text: 0.255..0.485 | Beat 2 text: 0.505..0.735 | Beat 3 text: 0.755..1.00

    // Beat 0: Progressive cinematic zoom out
    const b0LayerOpacity = 1 - clamp01((p - 0.21) / 0.07);
    const b0TextOpacity = 1 - clamp01((p - 0.19) / 0.045);
    const b0Scale = 1.14 - clamp01(p / 0.28) * 0.14;
    const b0TextY = -clamp01(p / 0.24) * 28;
    if (layerRefs.current[0]) layerRefs.current[0].style.opacity = b0LayerOpacity.toFixed(3);
    if (mediaRefs.current[0]) mediaRefs.current[0].style.transform = `scale(${b0Scale.toFixed(4)})`;
    if (textRefs.current[0]) {
      textRefs.current[0].style.opacity = b0TextOpacity.toFixed(3);
      textRefs.current[0].style.transform = `translate3d(0, calc(-50% + ${b0TextY.toFixed(1)}px), 0)`;
    }

    // Beat 1: Iris / clip-path frame expansion
    const b1LayerIn = clamp01((p - 0.21) / 0.07);
    const b1LayerOut = 1 - clamp01((p - 0.46) / 0.07);
    const b1LayerOpacity = Math.min(b1LayerIn, b1LayerOut);
    const b1TextIn = clamp01((p - 0.255) / 0.045);
    const b1TextOut = 1 - clamp01((p - 0.44) / 0.045);
    const b1TextOpacity = Math.min(b1TextIn, b1TextOut);
    const b1Iris = 1 - clamp01((p - 0.21) / 0.13);
    const b1Scale = 1.08 - clamp01((p - 0.22) / 0.32) * 0.08;
    const b1TextY = 22 - clamp01((p - 0.25) / 0.24) * 44;
    if (layerRefs.current[1]) {
      layerRefs.current[1].style.opacity = b1LayerOpacity.toFixed(3);
      layerRefs.current[1].style.clipPath = `inset(${(b1Iris * 12).toFixed(2)}% ${(b1Iris * 7).toFixed(2)}% ${(b1Iris * 12).toFixed(2)}% ${(b1Iris * 7).toFixed(2)}% round ${(b1Iris * 28).toFixed(1)}px)`;
    }
    if (mediaRefs.current[1]) mediaRefs.current[1].style.transform = `scale(${b1Scale.toFixed(4)})`;
    if (textRefs.current[1]) {
      textRefs.current[1].style.opacity = b1TextOpacity.toFixed(3);
      textRefs.current[1].style.transform = `translate3d(0, calc(-50% + ${b1TextY.toFixed(1)}px), 0)`;
    }

    // Beat 2: Horizontal cinema pan + scale
    const b2LayerIn = clamp01((p - 0.46) / 0.07);
    const b2LayerOut = 1 - clamp01((p - 0.71) / 0.07);
    const b2LayerOpacity = Math.min(b2LayerIn, b2LayerOut);
    const b2TextIn = clamp01((p - 0.505) / 0.045);
    const b2TextOut = 1 - clamp01((p - 0.69) / 0.045);
    const b2TextOpacity = Math.min(b2TextIn, b2TextOut);
    const b2Pan = 3 - clamp01((p - 0.48) / 0.32) * 6;
    const b2Scale = 1.1 - clamp01((p - 0.48) / 0.32) * 0.06;
    const b2TextY = 22 - clamp01((p - 0.5) / 0.24) * 44;
    if (layerRefs.current[2]) layerRefs.current[2].style.opacity = b2LayerOpacity.toFixed(3);
    if (mediaRefs.current[2]) {
      mediaRefs.current[2].style.transform = `translate3d(${b2Pan.toFixed(2)}%, 0, 0) scale(${b2Scale.toFixed(4)})`;
    }
    if (textRefs.current[2]) {
      textRefs.current[2].style.opacity = b2TextOpacity.toFixed(3);
      textRefs.current[2].style.transform = `translate3d(0, calc(-50% + ${b2TextY.toFixed(1)}px), 0)`;
    }

    // Beat 3: Curtain reveal + slow cinematic push-in
    const b3LayerIn = clamp01((p - 0.71) / 0.07);
    const b3TextIn = clamp01((p - 0.755) / 0.045);
    const b3Curtain = 1 - clamp01((p - 0.71) / 0.13);
    const b3Scale = 1.02 + clamp01((p - 0.71) / 0.29) * 0.08;
    const b3TextY = 22 - clamp01((p - 0.75) / 0.25) * 26;
    if (layerRefs.current[3]) {
      layerRefs.current[3].style.opacity = b3LayerIn.toFixed(3);
      layerRefs.current[3].style.clipPath = `inset(0% 0% ${(b3Curtain * 16).toFixed(2)}% 0% round ${(b3Curtain * 20).toFixed(1)}px)`;
    }
    if (mediaRefs.current[3]) mediaRefs.current[3].style.transform = `scale(${b3Scale.toFixed(4)})`;
    if (textRefs.current[3]) {
      textRefs.current[3].style.opacity = b3TextIn.toFixed(3);
      textRefs.current[3].style.transform = `translate3d(0, calc(-50% + ${b3TextY.toFixed(1)}px), 0)`;
    }
  }, []);

  useScrollScrub(containerRef, applyBeatStyles, 'sticky', prefersReduced);

  const jumpToBeat = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    if (prefersReduced) {
      setActiveIndex(index);
      return;
    }
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetY = computeChapterScrollTarget(
      sectionTop,
      el.offsetHeight,
      window.innerHeight,
      index,
      STORY_BEATS.length,
    );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  if (prefersReduced) {
    const current = STORY_BEATS[activeIndex];
    return (
      <section
        id="storytelling"
        data-section-theme="dark"
        className="relative bg-[#0A0A0A] py-20 text-white"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <MediaFrame asset={current.media} className="h-[520px] w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#09112D]/70 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FF6B6D]">
                {current.indexLabel} · {current.kicker}
              </p>
              <h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {current.headlineLead}
                <span className="font-editorial text-[1.08em] font-normal">
                  {current.headlineAccent}
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-base sm:text-lg text-[#E2E6F0]">
                {current.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {STORY_BEATS.map((beat, idx) => (
                  <button
                    key={beat.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      idx === activeIndex
                        ? 'bg-[#CD0F11] text-white'
                        : 'border border-white/25 bg-black/40 text-white/80 hover:text-white'
                    }`}
                  >
                    {beat.indexLabel}. {beat.headline}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="storytelling"
      data-section-theme="dark"
      aria-label="Narrativa visual de All American English"
      className="relative h-[360vh] bg-[#0A0A0A] text-white"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0A0A0A]">
        {/* Synchronized full-bleed photographic layers */}
        {STORY_BEATS.map((beat, idx) => (
          <div
            key={beat.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            aria-hidden={activeIndex !== idx}
            style={{ opacity: idx === 0 ? 1 : 0 }}
            className="absolute inset-0 will-change-transform"
          >
            <div
              ref={(el) => {
                mediaRefs.current[idx] = el;
              }}
              className="h-full w-full will-change-transform"
            >
              <MediaFrame asset={beat.media} className="h-full w-full" />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, #0A0A0A 0%, ${beat.accentTone} 52%, rgba(10,10,10,0.32) 100%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-[#0A0A0A]/45"
            />
          </div>
        ))}

        {/* Synchronized editorial typography stage */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-between px-5 pt-24 pb-10 sm:px-6 lg:px-8">
          <div className="flex items-center justify-end text-xs font-medium text-white/65">
            <span className="font-[var(--font-mono)] tabular-nums text-white">
              {String(activeIndex + 1).padStart(2, '0')} / 0{STORY_BEATS.length}
            </span>
          </div>

          <div className="relative min-h-[250px] sm:min-h-[280px]">
            {STORY_BEATS.map((beat, idx) => (
              <div
                key={beat.id}
                ref={(el) => {
                  textRefs.current[idx] = el;
                }}
                aria-hidden={activeIndex !== idx}
                style={{
                  opacity: idx === 0 ? 1 : 0,
                  transform: 'translate3d(0, -50%, 0)',
                }}
                className="pointer-events-none absolute inset-x-0 top-1/2 max-w-[760px] will-change-transform"
              >
                <p className="text-[13px] font-semibold tracking-[0.1em] text-[#FF7B7D]">
                  {beat.indexLabel}. {beat.kicker}
                </p>
                <h2 className="mt-4 text-[clamp(2.4rem,6.2vw,5.1rem)] font-bold leading-[1.03] tracking-[-0.042em] text-white">
                  {beat.headlineLead}
                  <span className="font-editorial text-[1.08em] font-normal">
                    {beat.headlineAccent}
                  </span>
                </h2>
                <p className="mt-5 max-w-[46ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-[1.68] text-[#D8DFEE]">
                  {beat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive chapter timeline & scroll-scrubbed progress bar */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STORY_BEATS.map((beat, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={beat.id}
                    type="button"
                    onClick={() => jumpToBeat(idx)}
                    className={`group text-left transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CD0F11] ${
                      isCurrent ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    <div className="font-[var(--font-mono)] text-[11px] tabular-nums text-[#FF6B6D]">
                      {beat.indexLabel}
                    </div>
                    <div className="mt-1 truncate text-xs sm:text-[13px] font-semibold text-white">
                      {beat.headline}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/20">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleX(0.04)' }}
                className="h-full w-full origin-left bg-[#CD0F11] will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
