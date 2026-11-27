import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { LEARNING_CLUBS } from '../data/content';
import { MediaFrame } from './MediaFrame';

export function LearningClubsScene() {
  const [activeClubId, setActiveClubId] = useState<string>(LEARNING_CLUBS[0].id);
  const touchStartXRef = useRef<number | null>(null);

  const activeIndex = LEARNING_CLUBS.findIndex((club) => club.id === activeClubId);

  const stepClub = (direction: 'prev' | 'next') => {
    const nextIndex =
      direction === 'next'
        ? (activeIndex + 1) % LEARNING_CLUBS.length
        : (activeIndex - 1 + LEARNING_CLUBS.length) % LEARNING_CLUBS.length;

    setActiveClubId(LEARNING_CLUBS[nextIndex].id);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      stepClub(deltaX < 0 ? 'next' : 'prev');
    }
  };

  return (
    <section
      id="clubs"
      data-section-theme="light"
      aria-label="Experiencia Práctica — Learning Clubs"
      className="relative scroll-mt-16 bg-white py-12 sm:py-16 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        {/* Compact editorial section header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <h2 className="text-[clamp(1.95rem,4.4vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
              El inglés sale del aula y se vive{' '}
              <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
                en situaciones reales.
              </span>
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#525866]">
              Clubes temáticos donde cantas, cocinas, creas y debates en inglés.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-start shrink-0">
            <span className="font-[var(--font-mono)] text-xs font-medium tabular-nums text-[#6B7280] lg:hidden">
              {String(activeIndex + 1).padStart(2, '0')} / {String(LEARNING_CLUBS.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepClub('prev')}
                aria-label="Ver Learning Club anterior"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0A0A0A] transition-all duration-150 hover:border-black/40 hover:bg-[#0A0A0A] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-[#CD0F11]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepClub('next')}
                aria-label="Ver siguiente Learning Club"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0A0A0A] transition-all duration-150 hover:border-black/40 hover:bg-[#0A0A0A] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-[#CD0F11]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Expandable Editorial Accordion Gallery */}
        <div className="mt-7 hidden lg:flex h-[460px] gap-3">
          {LEARNING_CLUBS.map((club, idx) => {
            const isExpanded = club.id === activeClubId;
            return (
              <button
                key={club.id}
                type="button"
                onClick={() => setActiveClubId(club.id)}
                onMouseEnter={() => setActiveClubId(club.id)}
                aria-expanded={isExpanded}
                className={`group relative h-full overflow-hidden rounded-[24px] text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11] ${
                  isExpanded ? 'flex-[3.2]' : 'flex-[0.98]'
                }`}
              >
                <MediaFrame
                  asset={club.media}
                  className="absolute inset-0 h-full w-full"
                  imgClassName={`transition-transform duration-700 ease-out ${
                    isExpanded ? 'scale-105' : 'scale-100 group-hover:scale-105'
                  }`}
                />

                {/* Measured scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-[#0A0A0A]/94 via-[#09112D]/45 to-[#0A0A0A]/55'
                      : 'bg-gradient-to-t from-[#0A0A0A]/90 via-[#09112D]/60 to-[#0A0A0A]/45'
                  }`}
                />

                <div
                  className={`relative z-10 flex h-full flex-col justify-between text-white ${
                    isExpanded ? 'p-7' : 'p-4'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium text-white/75">
                    <span className="font-[var(--font-mono)] tabular-nums">0{idx + 1}</span>
                    {isExpanded && <span>{club.category}</span>}
                  </div>

                  {isExpanded ? (
                    <div className="max-w-[430px]">
                      <h3 className="text-3xl font-bold tracking-[-0.035em] text-white">
                        {club.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-snug text-white/90">
                        {club.headline}
                      </p>
                      <p className="mt-3.5 text-xs font-medium tracking-wide text-[#FF8A8C]">
                        {club.focus}
                      </p>
                    </div>
                  ) : (
                    <div className="min-w-0">
                      <h3 className="text-[14px] font-bold tracking-[-0.02em] text-white leading-snug">
                        {club.title}
                      </h3>
                      <p className="mt-1 text-[11px] text-white/75 leading-snug">{club.category}</p>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Tablet & Mobile Interactive Expandable Accordion + Touch Swipe */}
        <div
          className="mt-6 flex flex-col gap-2.5 lg:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {LEARNING_CLUBS.map((club, idx) => {
            const isExpanded = club.id === activeClubId;
            return (
              <button
                key={club.id}
                type="button"
                onClick={() => setActiveClubId(club.id)}
                aria-expanded={isExpanded}
                className={`group relative w-full overflow-hidden rounded-[20px] text-left text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11] ${
                  isExpanded ? 'h-[280px] sm:h-[320px] shadow-[0_18px_40px_rgba(17,30,76,0.18)]' : 'h-[66px]'
                }`}
              >
                <MediaFrame
                  asset={club.media}
                  className="absolute inset-0 h-full w-full"
                  imgClassName={`transition-transform duration-700 ease-out ${
                    isExpanded ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-[#0A0A0A]/94 via-[#09112D]/48 to-[#0A0A0A]/58'
                      : 'bg-gradient-to-r from-[#0A0A0A]/86 via-[#09112D]/74 to-[#0A0A0A]/62'
                  }`}
                />

                {isExpanded ? (
                  <div className="relative z-10 flex h-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between text-xs font-medium text-white/80">
                      <span className="font-[var(--font-mono)] tabular-nums text-[#FF8A8C]">
                        0{idx + 1}
                      </span>
                      <span>{club.category}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold tracking-[-0.03em] text-white">
                        {club.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-snug text-white/92">
                        {club.headline}
                      </p>
                      <p className="mt-3 text-[11.5px] font-medium tracking-wide text-[#FF8A8C]">
                        {club.focus}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 flex h-full items-center justify-between gap-3 px-4">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-[var(--font-mono)] text-xs tabular-nums text-white/65">
                        0{idx + 1}
                      </span>
                      <span className="truncate text-[15px] font-bold tracking-[-0.02em] text-white">
                        {club.title}
                      </span>
                      <span className="hidden xs:inline truncate text-xs text-white/65">
                        · {club.category}
                      </span>
                    </div>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-white/75 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
