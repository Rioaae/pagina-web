import { useCallback, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { AAE_MEDIA } from '../config/media';
import { INSTITUTIONAL_INFO } from '../data/content';
import { usePrefersReducedMotion, useScrollScrub } from '../hooks/useScrollScrub';
import { MediaFrame } from './MediaFrame';

interface HeroSceneProps {
  onStartClick: () => void;
}

export function HeroScene({ onStartClick }: HeroSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const handleScrollProgress = useCallback((p: number) => {
    if (bgRef.current) {
      const scale = 1.02 + p * 0.12;
      const translateY = p * 14;
      bgRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
    }
    if (contentRef.current) {
      const translateY = -p * 56;
      const opacity = Math.max(0.15, 1 - p * 1.15);
      contentRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      contentRef.current.style.opacity = opacity.toFixed(3);
    }
  }, []);

  useScrollScrub(sectionRef, handleScrollProgress, 'exit', prefersReduced);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-section-theme="dark"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0A0A0A] pt-16 text-white"
    >
      {/* Full-bleed cinematic photography with scroll parallax & zoom */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0%, 0) scale(1.02)' }}
      >
        <MediaFrame asset={AAE_MEDIA.heroMain} priority className="h-full w-full" />
      </div>

      {/* Measured contrast scrims preserving architectural clarity on right and >7:1 legibility on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#09112D]/70 to-[#0A0A0A]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/45"
      />

      {/* Foreground Hero Composition */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-6 lg:px-8 will-change-transform"
      >
        <div className="max-w-[680px]">
          {/* Clean unboxed editorial metadata (zero pills) */}
          <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium tracking-wide text-white/80">
            <span className="font-semibold text-white">{INSTITUTIONAL_INFO.tagline}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>{INSTITUTIONAL_INFO.since}</span>
          </div>

          <h1 className="text-[clamp(2.65rem,6.2vw,5.1rem)] font-bold leading-[1.03] tracking-[-0.042em] text-white">
            El mundo no tiene{' '}
            <span className="font-editorial text-[1.08em] font-normal text-white">límites.</span>
          </h1>

          <p className="mt-6 max-w-[42ch] text-[clamp(1.05rem,1.55vw,1.2rem)] leading-[1.62] text-[#DCE2F0]">
            Inglés real para conectar con nuevas personas, descubrir oportunidades y llevar tu
            futuro más lejos.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#CD0F11] px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#B00C0E] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11]"
            >
              <span>QUIERO EMPEZAR</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#storytelling"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/8 px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-150 hover:border-white/60 hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>DESCUBRE LA EXPERIENCIA</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Quiet factual anchors */}
          <div className="mt-14 grid max-w-[640px] grid-cols-1 gap-5 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-6">
            <div>
              <div className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums">
                A1 – C2
              </div>
              <div className="mt-1 text-xs leading-relaxed text-white/70">Marco Común Europeo</div>
            </div>
            <div>
              <div className="font-[var(--font-display)] text-lg sm:text-[19px] font-bold leading-snug tracking-tight text-white">
                Clases para Kids, Teens y Adults
              </div>
              <div className="mt-1 text-xs leading-relaxed text-white/70">
                Desde los 5 años
              </div>
            </div>
            <div>
              <div className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums">
                3 sedes
              </div>
              <div className="mt-1 text-xs leading-relaxed text-white/70">
                Riobamba - Ambato - Pelileo
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <a
        href="#storytelling"
        aria-label="Deslizar hacia la historia de All American English"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-white/70 transition-colors hover:text-white"
      >
        <span className="whitespace-nowrap">Desliza para explorar</span>
        <span
          aria-hidden="true"
          className="flex h-6 w-4 items-start justify-center rounded-full border border-white/35 p-1"
        >
          <span className="h-1.5 w-0.5 rounded-full bg-white animate-bounce" />
        </span>
      </a>
    </section>
  );
}
