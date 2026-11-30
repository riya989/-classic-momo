import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Compass, MapPin, Navigation } from 'lucide-react';
import { stallConfig } from '../config/stallConfig';
import { getGoogleMapsDirectionsUrl } from '../utils/menuLogic';
import { RevealSection } from './RevealSection';

export function LocationSection() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const directionsUrl = getGoogleMapsDirectionsUrl(
    stallConfig.latitude,
    stallConfig.longitude,
  );

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const coords: [number, number] = [stallConfig.latitude, stallConfig.longitude];

    const map = L.map(container, {
      center: coords,
      zoom: 17,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const customPin = L.divIcon({
      className: 'momo-map-pin',
      html: `<div style="display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:9999px;background:#D4E426;color:#0E0D0B;border:3px solid #0E0D0B;box-shadow:0 8px 20px rgba(0,0,0,0.45);">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
      </div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -38],
    });

    const marker = L.marker(coords, {
      icon: customPin,
      title: stallConfig.name,
    }).addTo(map);

    marker.bindPopup(
      `<div style="padding:2px 4px;line-height:1.4;">
        <div style="font-weight:700;font-size:14px;color:#D4E426;">${stallConfig.name}</div>
        <div style="font-size:12px;color:#D6CFC3;margin-top:2px;">${stallConfig.businessType}</div>
      </div>`,
      { closeButton: true, autoPan: false },
    );

    marker.openPopup();

    mapInstanceRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
  }, []);

  const handleRecenter = () => {
    const map = mapInstanceRef.current;
    const marker = markerRef.current;
    if (!map) return;
    map.setView([stallConfig.latitude, stallConfig.longitude], 17, { animate: true });
    marker?.openPopup();
  };

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="py-16 sm:py-24 border-t border-[#F7F3E9]/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-[#D4E426] mb-1.5">
              {stallConfig.businessType}
            </p>
            <h2
              id="location-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F3E9]"
            >
              Find Classic Momo&apos;s Corner
            </h2>
          </div>

          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Recenter map on Classic Momo's Corner"
            className="self-start sm:self-auto inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#D6CFC3] hover:text-[#D4E426] bg-[#171512] border border-[#F7F3E9]/[0.1] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
          >
            <Compass className="w-4 h-4 text-[#D4E426]" aria-hidden="true" />
            <span>Recenter Pin</span>
          </button>
        </RevealSection>

        <RevealSection>
          <div className="rounded-3xl overflow-hidden bg-[#171512] border border-[#F7F3E9]/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            {/* Interactive OpenStreetMap + Leaflet Map */}
            <div
              ref={mapContainerRef}
              data-testid="stall-map"
              aria-label="Interactive map showing Classic Momo's Corner location"
              className="momo-leaflet-map w-full h-[340px] sm:h-[420px] z-0 relative"
            />

            {/* Location Action Bar */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-[#F7F3E9]/[0.08]">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 w-10 h-10 rounded-xl bg-[#D4E426]/12 border border-[#D4E426]/25 flex items-center justify-center text-[#D4E426]"
                >
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F7F3E9]">
                    {stallConfig.name}
                  </h3>
                  <p className="text-sm text-[#B8B0A2] mt-0.5">
                    {stallConfig.businessType}
                    <span aria-hidden="true" className="mx-2 text-[#F7F3E9]/25">
                      ·
                    </span>
                    <span className="tabular-nums text-[#D6CFC3]">
                      {stallConfig.latitude}, {stallConfig.longitude}
                    </span>
                  </p>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#0E0D0B] bg-[#D4E426] hover:bg-[#E3F145] rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171512] focus-visible:ring-[#D4E426]"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
