/// <reference types="google.maps" />
import { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Compass, Loader2, MapPin, Navigation } from 'lucide-react';
import {
  CAMPUS_LOCATIONS,
  createDirectWhatsAppUrl,
  type CampusLocation,
} from '../data/content';

interface ResolvedCampusPlace {
  id: CampusLocation['id'];
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

function buildGoogleMapsFallbackSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function isQuotaError(error: unknown): boolean {
  const text =
    error instanceof Error
      ? `${error.name} ${error.message}`
      : typeof error === 'object' && error !== null
        ? JSON.stringify(error)
        : String(error);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('OverQuotaMapError') ||
    text.includes('QuotaExceededError') ||
    text.includes('429')
  );
}

interface CampusMarkerProps {
  campus: CampusLocation;
  resolved: ResolvedCampusPlace;
  isSelected: boolean;
  onSelect: () => void;
  onCloseInfo: () => void;
}

function CampusMarker({
  campus,
  resolved,
  isSelected,
  onSelect,
  onCloseInfo,
}: CampusMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolved.location}
        title={campus.name}
        zIndex={isSelected ? 20 : 10}
        onClick={onSelect}
      >
        <Pin
          background={isSelected ? '#CD0F11' : '#111E4C'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.2 : 1.02}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={250} onCloseClick={onCloseInfo}>
          <div className="p-1 text-[#0A0A0A]">
            <p className="text-[11px] font-semibold text-[#CD0F11]">{campus.roleLabel}</p>
            <h4 className="mt-0.5 text-sm font-bold text-[#0A0A0A]">{campus.name}</h4>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5060]">{campus.addressNote}</p>
            <a
              href={resolved.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#111E4C] hover:underline focus:outline-none focus-visible:outline-2 focus-visible:outline-[#111E4C]"
            >
              <span>Abrir en Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface CampusMapCanvasProps {
  selectedCampusId: CampusLocation['id'] | 'all';
  onSelectCampus: (id: CampusLocation['id'] | 'all') => void;
  resolvedPlaces: Record<string, ResolvedCampusPlace>;
  onPlacesResolved: (places: Record<string, ResolvedCampusPlace>) => void;
  onResolutionError: (message: string | null) => void;
}

function CampusMapCanvas({
  selectedCampusId,
  onSelectCampus,
  resolvedPlaces,
  onPlacesResolved,
  onResolutionError,
}: CampusMapCanvasProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [isSearching, setIsSearching] = useState(true);

  // Resolve live coordinates via Places API (New) — zero hardcoded coordinates
  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    const resolveCampuses = async () => {
      setIsSearching(true);
      onResolutionError(null);
      const nextResolved: Record<string, ResolvedCampusPlace> = {};

      for (const campus of CAMPUS_LOCATIONS) {
        const queries = [campus.primaryQuery, campus.fallbackQuery];
        const expectedCity = campus.city.toLowerCase();
        for (let qIdx = 0; qIdx < queries.length; qIdx++) {
          const textQuery = queries[qIdx];
          try {
            const response = await placesLib.Place.searchByText({
              textQuery,
              fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
              language: 'es',
              region: 'EC',
              maxResultCount: 1,
            });
            const match = response.places?.[0];
            if (match?.location) {
              const addr = (match.formattedAddress ?? '').toLowerCase();
              const isPrimaryQuery = qIdx === 0;
              if (isPrimaryQuery && addr && !addr.includes(expectedCity)) {
                continue;
              }
              nextResolved[campus.id] = {
                id: campus.id,
                placeId: match.id ?? campus.id,
                displayName: match.displayName ?? campus.name,
                formattedAddress: match.formattedAddress ?? campus.addressNote,
                location: {
                  lat: match.location.lat(),
                  lng: match.location.lng(),
                },
                googleMapsURI:
                  match.googleMapsURI ?? buildGoogleMapsFallbackSearchUrl(textQuery),
              };
              break;
            }
          } catch (error) {
            if (isQuotaError(error)) {
              window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
              if (!cancelled) {
                onResolutionError(
                  'Se alcanzó el límite temporal del mapa interactivo. Puedes abrir cada sede en Google Maps.',
                );
                setIsSearching(false);
              }
              return;
            }
          }
        }
      }

      if (!cancelled) {
        onPlacesResolved(nextResolved);
        setIsSearching(false);
      }
    };

    void resolveCampuses();

    return () => {
      cancelled = true;
    };
  }, [placesLib, onPlacesResolved, onResolutionError]);

  // Smoothly frame all 3 campuses or focus the selected campus
  useEffect(() => {
    if (!map) return;
    const resolvedList = Object.values(resolvedPlaces);
    if (resolvedList.length === 0) return;

    if (selectedCampusId === 'all') {
      if (resolvedList.length === 1) {
        map.panTo(resolvedList[0].location);
        map.setZoom(14);
        return;
      }
      const bounds = new google.maps.LatLngBounds();
      for (const item of resolvedList) {
        bounds.extend(item.location);
      }
      map.fitBounds(bounds, { top: 48, right: 44, bottom: 48, left: 44 });
      return;
    }

    const active = resolvedPlaces[selectedCampusId];
    if (active) {
      map.panTo(active.location);
      map.setZoom(16);
    }
  }, [map, resolvedPlaces, selectedCampusId]);

  if (apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-white p-6 text-center">
        <MapPin className="h-7 w-7 text-[#111E4C]" aria-hidden="true" />
        <p className="mt-2.5 max-w-xs text-sm font-medium text-[#1D2230]">
          Usa &ldquo;Ver en Google Maps&rdquo; en cada sede para abrir la ubicación directa.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: -1.83, lng: -78.18 }}
        defaultZoom={7}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        style={{ width: '100%', height: '100%' }}
      >
        {CAMPUS_LOCATIONS.map((campus) => {
          const resolved = resolvedPlaces[campus.id];
          if (!resolved) return null;
          return (
            <CampusMarker
              key={campus.id}
              campus={campus}
              resolved={resolved}
              isSelected={selectedCampusId === campus.id}
              onSelect={() => onSelectCampus(campus.id)}
              onCloseInfo={() => onSelectCampus('all')}
            />
          );
        })}
      </GoogleMap>

      {isSearching && (
        <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/95 px-3 py-1.5 text-xs font-medium text-[#111E4C] shadow-sm backdrop-blur">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#CD0F11]" aria-hidden="true" />
          <span>Ubicando sedes...</span>
        </div>
      )}
    </div>
  );
}

export function CampusLocationsScene() {
  const [selectedCampusId, setSelectedCampusId] = useState<CampusLocation['id'] | 'all'>('all');
  const [resolvedPlaces, setResolvedPlaces] = useState<Record<string, ResolvedCampusPlace>>({});
  const [resolutionError, setResolutionError] = useState<string | null>(null);

  const handlePlacesResolved = useCallback((places: Record<string, ResolvedCampusPlace>) => {
    setResolvedPlaces(places);
  }, []);

  return (
    <section
      id="sedes"
      data-section-theme="light"
      aria-label="Nuestras sedes en Ecuador — Riobamba, Ambato y Pelileo"
      className="relative scroll-mt-16 border-t border-black/8 bg-[#F5F5F7] py-14 sm:py-20 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#CD0F11]">
              Nuestras sedes
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
              Encuéntranos en{' '}
              <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
                Riobamba, Ambato y Pelileo.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCampusId('all')}
            className={`inline-flex min-h-[40px] items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:self-auto ${
              selectedCampusId === 'all'
                ? 'border-[#111E4C] bg-[#111E4C] text-white'
                : 'border-black/15 bg-white text-[#111E4C] hover:border-[#111E4C]'
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ver las 3 sedes</span>
          </button>
        </div>

        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-[0.86fr_1.14fr] lg:gap-7">
          {/* Left: Selectable Campus Cards */}
          <div className="flex flex-col gap-3">
            {CAMPUS_LOCATIONS.map((campus) => {
              const isSelected = selectedCampusId === campus.id;
              const resolved = resolvedPlaces[campus.id];
              const mapsUrl =
                resolved?.googleMapsURI ?? buildGoogleMapsFallbackSearchUrl(campus.primaryQuery);

              return (
                <div
                  key={campus.id}
                  className={`rounded-[20px] border p-4 sm:p-5 transition-all duration-200 ${
                    isSelected
                      ? 'border-[#111E4C] bg-white shadow-[0_14px_34px_rgba(17,30,76,0.08)]'
                      : 'border-black/8 bg-white/80 hover:border-black/25 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCampusId(campus.id)}
                    aria-pressed={isSelected}
                    className="flex w-full items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111E4C]"
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#CD0F11] text-white'
                          : 'bg-[#111E4C]/8 text-[#111E4C]'
                      }`}
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-bold tracking-tight text-[#0A0A0A]">
                          {campus.name}
                        </h3>
                        <span className="text-[11px] font-semibold text-[#111E4C]/65">
                          · {campus.province}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#4A5060]">
                        {campus.addressNote}
                      </p>
                    </div>
                  </button>

                  <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-black/8 pt-3 pl-11">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E4C] transition-colors hover:text-[#CD0F11]"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ver en Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {campus.id === 'riobamba' && (
                      <a
                        href={createDirectWhatsAppUrl(campus.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#525866] transition-colors hover:text-[#111E4C]"
                      >
                        <span>Consultar por WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}

            {resolutionError && (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                {resolutionError}
              </p>
            )}
          </div>

          {/* Right: Interactive Google Maps Platform Map */}
          <div className="h-[340px] sm:h-[400px] lg:h-auto lg:min-h-[420px] w-full overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_18px_48px_rgba(17,30,76,0.08)]">
            {MAPS_API_KEY ? (
              <APIProvider apiKey={MAPS_API_KEY} language="es" region="EC">
                <CampusMapCanvas
                  selectedCampusId={selectedCampusId}
                  onSelectCampus={setSelectedCampusId}
                  resolvedPlaces={resolvedPlaces}
                  onPlacesResolved={handlePlacesResolved}
                  onResolutionError={setResolutionError}
                />
              </APIProvider>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <MapPin className="h-7 w-7 text-[#111E4C]" aria-hidden="true" />
                <p className="mt-2.5 max-w-xs text-sm font-medium text-[#1D2230]">
                  Abre cada sede directamente en Google Maps desde las tarjetas.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
