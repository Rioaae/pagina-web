import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CEFR_LEVELS, createDirectWhatsAppUrl, type CefrLevel } from '../data/content';

interface CefrLevelsSceneProps {
  onDiscoverLevelClick?: (levelCode: CefrLevel['code']) => void;
}

export function CefrLevelsScene(_props: CefrLevelsSceneProps) {
  const [selectedCode, setSelectedCode] = useState<CefrLevel['code']>('B1');

  const currentLevel =
    CEFR_LEVELS.find((lvl) => lvl.code === selectedCode) ?? CEFR_LEVELS[0];
  const currentIndex = CEFR_LEVELS.findIndex((lvl) => lvl.code === selectedCode);

  return (
    <section
      id="niveles"
      data-section-theme="light"
      aria-label="Tu camino del A1 al C2 — Marco Común Europeo"
      className="relative scroll-mt-16 bg-white py-14 sm:py-20 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-[620px]">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-[#CD0F11]">
            Marco Común Europeo (MCER)
          </p>
          <h2 className="mt-2.5 text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
            Tu camino del{' '}
            <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
              A1 al C2.
            </span>
          </h2>
        </div>

        {/* Interactive Level Selector Bar */}
        <div
          role="tablist"
          aria-label="Selecciona un nivel del Marco Común Europeo"
          className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-[#F5F5F7] p-1.5 sm:grid-cols-6"
        >
          {CEFR_LEVELS.map((level) => {
            const isSelected = level.code === selectedCode;
            return (
              <button
                key={level.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="cefr-level-panel"
                onClick={() => setSelectedCode(level.code)}
                className={`relative flex min-h-[56px] flex-col items-center justify-center rounded-xl px-3 py-2.5 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11] ${
                  isSelected
                    ? 'bg-[#111E4C] text-white shadow-sm'
                    : 'text-[#0A0A0A]/75 hover:bg-white hover:text-[#0A0A0A]'
                }`}
              >
                <span className="font-[var(--font-display)] text-lg font-bold tracking-tight tabular-nums">
                  {level.code}
                </span>
                <span
                  className={`text-[11px] font-medium whitespace-nowrap ${
                    isSelected ? 'text-white/80' : 'text-[#525866]'
                  }`}
                >
                  {level.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage Panel */}
        <div
          id="cefr-level-panel"
          role="tabpanel"
          aria-live="polite"
          className="mt-6 grid items-stretch gap-7 rounded-[24px] border border-black/8 bg-[#F5F5F7] p-5 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:p-9"
        >
          {/* Left: Editorial Description & Capabilities */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#111E4C]">
                <span>{currentLevel.code} — {currentLevel.name}</span>
                <span aria-hidden="true" className="text-black/25">·</span>
                <span className="text-[#525866] font-medium">{currentLevel.stage}</span>
              </div>

              <h3 className="mt-2.5 text-[clamp(1.55rem,2.6vw,2.2rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#0A0A0A]">
                {currentLevel.headline}
              </h3>

              <ul className="mt-5 space-y-2.5 border-t border-black/8 pt-5">
                {currentLevel.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm sm:text-[15px] leading-[1.55] text-[#1D2230]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#CD0F11]"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-5">
              <p className="text-xs leading-relaxed text-[#4A5060] max-w-sm">
                {currentLevel.realWorldContext}
              </p>
              <a
                href={createDirectWhatsAppUrl(
                  `Hola, quiero agendar un Placement Test para descubrir mi nivel de inglés en All American English (estuve viendo el nivel ${currentLevel.code}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#CD0F11] px-6 py-3 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B00C0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11]"
              >
                <span>DESCUBRE TU NIVEL</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Minimalist Typographic & Spectrum Visualization */}
          <div className="flex flex-col justify-between rounded-[20px] bg-[#111E4C] p-6 sm:p-7 text-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-white/60">Nivel seleccionado</p>
                <div className="mt-1 font-[var(--font-display)] text-[clamp(3.6rem,6.5vw,5rem)] font-extrabold leading-none tracking-[-0.06em] tabular-nums text-white">
                  {currentLevel.code}
                </div>
              </div>
              <div className="text-right">
                <span className="font-[var(--font-mono)] text-xs tabular-nums text-white/60">
                  Etapa 0{currentIndex + 1} / 06
                </span>
                <p className="mt-1 text-sm font-semibold text-[#FF7B7D]">
                  {currentLevel.name}
                </p>
              </div>
            </div>

            {/* Clean proficiency horizon bars */}
            <div className="mt-7 space-y-4">
              {[
                { label: 'Comprensión (Listening & Reading)', value: currentLevel.spectrum.comprehension },
                { label: 'Expresión (Speaking & Writing)', value: currentLevel.spectrum.expression },
                { label: 'Interacción espontánea', value: currentLevel.spectrum.interaction },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/80">{bar.label}</span>
                    <span className="font-[var(--font-mono)] tabular-nums text-white/65">
                      {bar.value}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      style={{ transform: `scaleX(${bar.value / 100})` }}
                      className="h-full w-full origin-left rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Step progression timeline */}
            <div className="mt-7 border-t border-white/15 pt-4">
              <div className="flex items-center justify-between text-[11px] font-[var(--font-mono)] tabular-nums text-white/55">
                {CEFR_LEVELS.map((lvl, idx) => (
                  <span
                    key={lvl.code}
                    className={
                      idx <= currentIndex ? 'font-semibold text-white' : 'text-white/35'
                    }
                  >
                    {lvl.code}
                  </span>
                ))}
              </div>
              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  style={{ transform: `scaleX(${(currentIndex + 1) / CEFR_LEVELS.length})` }}
                  className="h-full w-full origin-left rounded-full bg-[#CD0F11] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
