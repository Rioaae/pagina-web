import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Star, X } from 'lucide-react';
import { AAE_MEDIA, type MediaAsset } from '../config/media';
import { MediaFrame } from './MediaFrame';

const PERFORMANCE_METRICS = [
  {
    value: '98%',
    title: 'Tasa de Aprobación',
    subtitle: 'En exámenes internacionales oficiales',
    accentText: 'text-[#CD0F11]',
    accentBar: 'bg-[#CD0F11]',
  },
  {
    value: '92%',
    title: 'Satisfacción Plena',
    subtitle: 'Recomendación activa de familias y egresados',
    accentText: 'text-[#111E4C]',
    accentBar: 'bg-[#111E4C]',
  },
  {
    value: '85%',
    title: 'Nivel B1 o Superior',
    subtitle: 'Fluidez conversacional espontánea',
    accentText: 'text-[#0A0A0A]',
    accentBar: 'bg-[#15803D]',
  },
] as const;

interface VideoTestimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  duration: string;
  quote: string;
  media: MediaAsset;
}

const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: 'vid-camila',
    name: 'Camila Morales',
    role: 'Estudiante B2 · Riobamba',
    rating: 5,
    duration: '0:42',
    quote: '«Perdí el miedo a hablar en público; los clubes hacen que el inglés se sienta natural.»',
    media: AAE_MEDIA.testimonialVideo1,
  },
  {
    id: 'vid-veronica',
    name: 'Verónica Salazar',
    role: 'Madre de familia · Programa Kids',
    rating: 5,
    duration: '0:54',
    quote: '«Empezó a los 6 años y hoy disfruta cada clase. Notamos su avance mes a mes.»',
    media: AAE_MEDIA.testimonialVideo2,
  },
  {
    id: 'vid-daniel',
    name: 'Daniel Paredes',
    role: 'Preparación Cambridge · Ambato',
    rating: 5,
    duration: '0:38',
    quote: '«Los simulacros me dieron la seguridad para certificarme y postular a mi posgrado.»',
    media: AAE_MEDIA.testimonialVideo3,
  },
];

export function ProvenResultsScene() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [modalVideo, setModalVideo] = useState<VideoTestimonial | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  useEffect(() => {
    if (!modalVideo) return;
    setIsPlayingPreview(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalVideo(null);
        setIsPlayingPreview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalVideo]);

  const slideBy = (direction: 'prev' | 'next') => {
    const nextIndex =
      direction === 'next'
        ? (activeSlide + 1) % VIDEO_TESTIMONIALS.length
        : (activeSlide - 1 + VIDEO_TESTIMONIALS.length) % VIDEO_TESTIMONIALS.length;

    setActiveSlide(nextIndex);

    const rail = railRef.current;
    if (rail) {
      const card = rail.children[nextIndex] as HTMLElement | undefined;
      if (card) {
        rail.scrollTo({
          left: card.offsetLeft - rail.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section
      id="resultados"
      data-section-theme="light"
      aria-label="Testimonios y resultados comprobados"
      className="relative scroll-mt-16 bg-[#F5F5F7] py-14 sm:py-20 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-[680px]">
          <p className="text-[13px] font-semibold tracking-[0.1em] uppercase text-[#CD0F11]">
            Testimonios y resultados
          </p>
          <h2 className="mt-2.5 text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
            Historias reales y{' '}
            <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
              resultados comprobados.
            </span>
          </h2>
        </div>

        {/* Three Clean Performance Metric Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PERFORMANCE_METRICS.map((metric) => (
            <article
              key={metric.title}
              className="flex flex-col justify-between rounded-[22px] border border-black/8 bg-white p-6 sm:p-7 shadow-[0_14px_36px_rgba(17,30,76,0.04)]"
            >
              <div>
                <div className={`h-1 w-10 rounded-full ${metric.accentBar}`} aria-hidden="true" />
                <div
                  className={`mt-4 font-[var(--font-display)] text-[clamp(2.9rem,4.8vw,3.9rem)] font-extrabold leading-none tracking-[-0.05em] tabular-nums ${metric.accentText}`}
                >
                  {metric.value}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-[var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[#0A0A0A]">
                  {metric.title}
                </h3>
                <p className="mt-1 text-sm leading-[1.55] text-[#525866]">{metric.subtitle}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Swipeable 3-Video Testimonials Carousel with Star Ratings & Comments */}
        <div className="mt-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-label="Calificación 5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#0A0A0A]">
                Experiencias en video
              </span>
              <span className="font-[var(--font-mono)] text-xs tabular-nums text-[#525866]">
                0{activeSlide + 1} / 0{VIDEO_TESTIMONIALS.length}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => slideBy('prev')}
                aria-label="Testimonio en video anterior"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0A0A0A] transition-colors hover:border-[#111E4C] hover:bg-[#111E4C] hover:text-white focus-visible:outline-2 focus-visible:outline-[#111E4C]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => slideBy('next')}
                aria-label="Siguiente testimonio en video"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0A0A0A] transition-colors hover:border-[#111E4C] hover:bg-[#111E4C] hover:text-white focus-visible:outline-2 focus-visible:outline-[#111E4C]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {VIDEO_TESTIMONIALS.map((item, idx) => {
              const isFocused = idx === activeSlide;
              return (
                <article
                  key={item.id}
                  onMouseEnter={() => setActiveSlide(idx)}
                  className={`flex w-[84vw] max-w-[385px] shrink-0 snap-start flex-col overflow-hidden rounded-[26px] border bg-white transition-all duration-300 sm:w-[370px] lg:w-[calc((100%-40px)/3)] lg:max-w-none ${
                    isFocused
                      ? 'border-[#111E4C]/25 shadow-[0_20px_48px_rgba(17,30,76,0.10)]'
                      : 'border-black/8 shadow-[0_12px_32px_rgba(17,30,76,0.04)]'
                  }`}
                >
                  {/* Video Poster / Player Trigger */}
                  <button
                    type="button"
                    onClick={() => setModalVideo(item)}
                    aria-label={`Reproducir video testimonio de ${item.name}`}
                    className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#0A0A0A] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#CD0F11]"
                  >
                    <MediaFrame
                      asset={item.media}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/15 to-transparent"
                    />

                    {/* Centered frosted glass Play button */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:border-[#CD0F11] group-hover:bg-[#CD0F11]"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    {/* Quiet duration stamp */}
                    <span className="absolute right-4 top-4 rounded-full bg-black/60 px-2.5 py-1 font-[var(--font-mono)] text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                      {item.duration}
                    </span>

                    {/* Speaker anchor over scrim */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="font-[var(--font-display)] text-base font-bold leading-tight">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-white/75">{item.role}</p>
                    </div>
                  </button>

                  {/* Stars & Comment */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div
                        className="flex items-center gap-0.5 text-[#F59E0B]"
                        aria-label={`${item.rating} de 5 estrellas`}
                      >
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star key={sIdx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <p className="mt-3 text-[14px] leading-[1.68] text-[#3A3F4B]">
                        {item.quote}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Video Testimonial Modal */}
      {modalVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Video testimonio de ${modalVideo.name}`}
          onClick={() => {
            setModalVideo(null);
            setIsPlayingPreview(false);
          }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] overflow-hidden rounded-[28px] border border-white/15 bg-[#11131A] text-white shadow-2xl"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
              {modalVideo.media.videoSrc ? (
                <video
                  src={modalVideo.media.videoSrc}
                  poster={modalVideo.media.imageSrc}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={modalVideo.media.imageSrc}
                    alt={modalVideo.media.alt}
                    className={`h-full w-full object-cover transition-transform duration-[8000ms] ease-linear ${
                      isPlayingPreview ? 'scale-108' : 'scale-100'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40"
                  />

                  <button
                    type="button"
                    onClick={() => setIsPlayingPreview((prev) => !prev)}
                    aria-label={isPlayingPreview ? 'Pausar vista previa' : 'Reproducir vista previa'}
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/50 text-white backdrop-blur-md transition-transform hover:scale-105"
                  >
                    {isPlayingPreview ? (
                      <Pause className="h-6 w-6 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    )}
                  </button>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-center gap-0.5 text-[#F59E0B]">
                      {Array.from({ length: modalVideo.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-2.5 text-sm leading-[1.6] text-white/95">
                      {modalVideo.quote}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-xs text-white/70">
                      <span>
                        <strong className="text-white">{modalVideo.name}</strong> · {modalVideo.role}
                      </span>
                      <span className="font-[var(--font-mono)] tabular-nums">
                        {modalVideo.duration}
                      </span>
                    </div>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => {
                  setModalVideo(null);
                  setIsPlayingPreview(false);
                }}
                aria-label="Cerrar video testimonio"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/85"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
