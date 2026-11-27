import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollScrub';
import { MediaFrame } from './MediaFrame';

interface CertificationsSceneProps {
  onCertificationInterest: (certName: string) => void;
}

export function CertificationsScene({ onCertificationInterest }: CertificationsSceneProps) {
  const [activeCertId, setActiveCertId] = useState<CertificationItem['id']>('cambridge');
  const [activeHotspotId, setActiveHotspotId] = useState<string>(CERTIFICATIONS[0].hotspots[0].id);
  const [focusZoom, setFocusZoom] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxZoomed, setLightboxZoomed] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const prefersReduced = usePrefersReducedMotion();

  const currentCert =
    CERTIFICATIONS.find((cert) => cert.id === activeCertId) ?? CERTIFICATIONS[0];
  const currentHotspot =
    currentCert.hotspots.find((h) => h.id === activeHotspotId) ?? currentCert.hotspots[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
        setLightboxZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const handleSelectCert = (cert: CertificationItem) => {
    setActiveCertId(cert.id);
    setActiveHotspotId(cert.hotspots[0].id);
    setFocusZoom(false);
  };

  const handleHotspotSelect = (hotspotId: string) => {
    setActiveHotspotId(hotspotId);
    setFocusZoom(true);
  };

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || focusZoom) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width;
    const yRatio = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - yRatio) * 6,
      ry: (xRatio - 0.5) * 8,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="certificaciones"
      data-section-theme="dark"
      aria-label="Preparación y Certificaciones Internacionales Cambridge, TOEFL e IELTS"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#09112D] via-[#111E4C] to-[#0A0A0A] py-14 sm:py-20 text-white"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        {/* Clean, airy header row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[700px]">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#FF7B7D]">
              Preparación internacional
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.038em] text-white">
              Prepárate para
              <br className="hidden sm:block" />{' '}
              <span className="font-editorial text-[1.06em] font-normal text-white sm:whitespace-nowrap">
                Cambridge, TOEFL e IELTS.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Selecciona una certificación internacional"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-white/6 p-1"
          >
            {CERTIFICATIONS.map((cert) => {
              const isSelected = cert.id === activeCertId;
              return (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCert(cert)}
                  className={`min-h-[42px] rounded-full px-5 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11] ${
                    isSelected
                      ? 'bg-white text-[#111E4C]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {cert.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Specimen Stage */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12">
          {/* Left: Interactive Photographic Certificate Specimen with Spatial Hotspot Pins */}
          <div>
            <div className="[perspective:1500px]">
              <div
                onMouseMove={handlePointerMove}
                onMouseLeave={resetTilt}
                style={{
                  transform: prefersReduced
                    ? undefined
                    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-white/15 bg-[#12151E] shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
              >
                {/* Certificate Specimen Image with smooth focus zoom toward selected hotspot */}
                <div
                  className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transformOrigin: `${currentHotspot.xPercent}% ${currentHotspot.yPercent}%`,
                    transform: focusZoom && !prefersReduced ? 'scale(1.16)' : 'scale(1)',
                  }}
                >
                  <MediaFrame
                    asset={currentCert.certificateMedia}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>

                {/* Subtle top-right zoom & expand controls keeping the certificate unobstructed */}
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-end p-3.5 sm:p-4">
                  <div className="pointer-events-auto flex items-center gap-2">
                    {focusZoom && (
                      <button
                        type="button"
                        onClick={() => setFocusZoom(false)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/90"
                      >
                        <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Vista completa</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setLightboxZoomed(false);
                        setLightboxOpen(true);
                      }}
                      aria-label={`Ampliar certificado de muestra ${currentCert.name}`}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-black/75 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#CD0F11]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ampliar</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Spatial Pins directly on the Certificate Specimen */}
                {currentCert.hotspots.map((spot, idx) => {
                  const isActive = spot.id === currentHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleHotspotSelect(spot.id)}
                      aria-label={`Inspeccionar ${spot.label}: ${spot.title}`}
                      aria-pressed={isActive}
                      style={{
                        left: `${spot.xPercent}%`,
                        top: `${spot.yPercent}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border text-xs font-bold tabular-nums shadow-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive
                          ? 'scale-110 border-white bg-[#CD0F11] text-white'
                          : 'border-white/85 bg-[#111E4C]/92 text-white hover:scale-105 hover:bg-[#CD0F11]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Hotspot Selector Strip + Concise Explanation underneath the image */}
            <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {currentCert.hotspots.map((spot, idx) => {
                    const isActive = spot.id === currentHotspot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleHotspotSelect(spot.id)}
                        aria-pressed={isActive}
                        className={`inline-flex min-h-[36px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#CD0F11] ${
                          isActive
                            ? 'bg-[#CD0F11] text-white'
                            : 'bg-white/8 text-white/75 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        <span className="font-[var(--font-mono)] tabular-nums">0{idx + 1}</span>
                        <span>{spot.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="text-[11px] font-medium text-white/55">
                  Muestra ilustrativa · {currentCert.sampleScoreDisplay}
                </span>
              </div>

              <div aria-live="polite" className="mt-4">
                <h4 className="text-[15px] font-bold text-white">{currentHotspot.title}</h4>
                <p className="mt-1.5 max-w-[60ch] text-[14px] leading-[1.65] text-[#C6CEDF]">
                  {currentHotspot.detail}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Calm, Scannable Editorial Overview (no text fatigue) */}
          <div className="flex flex-col justify-between space-y-6 pt-1">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                <span>{currentCert.cefrRange}</span>
                <span aria-hidden="true">·</span>
                <span className="font-[var(--font-mono)] tabular-nums text-white">
                  {currentCert.scaleLabel}: {currentCert.scaleValue}
                </span>
              </div>

              <h3 className="mt-2.5 text-2xl sm:text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-white">
                {currentCert.fullTitle}
              </h3>

              <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.65] text-[#C6CEDF]">
                {currentCert.projection}
              </p>

              <div className="mt-5 divide-y divide-white/12 border-y border-white/12">
                <div className="py-3.5">
                  <p className="text-xs font-semibold text-[#FF7B7D]">
                    Preparación en All American English
                  </p>
                  <p className="mt-1 text-sm leading-[1.6] text-white/80">
                    {currentCert.aaePreparation}
                  </p>
                </div>

                <div className="py-3.5">
                  <p className="text-xs font-semibold text-[#FF7B7D]">Competencias evaluadas</p>
                  <p className="mt-1 text-sm text-white/80">
                    {currentCert.focusAreas.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onCertificationInterest(currentCert.name)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#CD0F11] px-7 py-3.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B00C0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CD0F11]"
              >
                <span>PREPARARME PARA {currentCert.name.toUpperCase()}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Full-Inspect Certificate Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada del certificado de muestra ${currentCert.name}`}
          onClick={() => {
            setLightboxOpen(false);
            setLightboxZoomed(false);
          }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-[960px] flex-col overflow-hidden rounded-[26px] border border-white/15 bg-[#12151E] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs font-semibold text-[#FF7B7D]">{currentCert.name}</p>
                <p className="text-sm font-semibold text-white">
                  Certificado de muestra ilustrativa · {currentCert.sampleScoreDisplay}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxZoomed((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                >
                  {lightboxZoomed ? (
                    <>
                      <ZoomOut className="h-4 w-4" aria-hidden="true" />
                      <span>Ajustar</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      <span>Acercar 1.4x</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    setLightboxZoomed(false);
                  }}
                  aria-label="Cerrar vista ampliada del certificado"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-auto p-4 sm:p-6">
              <div
                className="mx-auto transition-transform duration-300 ease-out"
                style={{
                  transform: lightboxZoomed ? 'scale(1.4)' : 'scale(1)',
                  transformOrigin: 'center top',
                }}
              >
                <MediaFrame
                  asset={currentCert.certificateMedia}
                  className="aspect-[4/3] w-full rounded-2xl"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
