import { ArrowUpRight } from 'lucide-react';
import { LIFE_STAGES, type LifeStage } from '../data/content';
import { MediaFrame } from './MediaFrame';

interface LifeStagesSceneProps {
  onSelectStage: (stage: LifeStage) => void;
}

export function LifeStagesScene({ onSelectStage }: LifeStagesSceneProps) {
  return (
    <section
      id="etapas"
      data-section-theme="light"
      aria-label="Una experiencia para cada etapa"
      className="relative scroll-mt-16 bg-[#F5F5F7] py-14 sm:py-20 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-[640px]">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#CD0F11]">
            Una experiencia para cada etapa
          </p>
          <h2 className="mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
            Tu historia con el inglés{' '}
            <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
              empieza aquí.
            </span>
          </h2>
          <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.7] text-[#525866]">
            Programas y experiencias de aprendizaje para acompañar diferentes edades y objetivos.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LIFE_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage)}
              aria-label={`Explorar programa ${stage.title}: ${stage.description}`}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-[#0A0A0A] text-left shadow-[0_20px_50px_rgba(17,30,76,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111E4C]"
            >
              <MediaFrame
                asset={stage.media}
                className="absolute inset-0 h-full w-full"
                imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />

              {/* Crisp editorial scrim guaranteeing >7:1 legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/92 via-[#0A0A0A]/36 to-transparent"
              />

              <span
                aria-hidden="true"
                className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white/85 backdrop-blur-sm transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#0A0A0A]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>

              <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6 text-white">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#FF8C8E]">
                  {stage.kicker}
                </p>
                <h3 className="mt-1.5 font-[var(--font-display)] text-2xl sm:text-[25px] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[28ch] text-[13.5px] leading-[1.55] text-[#E2E7F2]">
                  {stage.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
