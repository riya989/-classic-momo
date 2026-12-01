import { Navigation, Phone, UtensilsCrossed } from 'lucide-react';
import { stallConfig } from '../config/stallConfig';
import { getGoogleMapsDirectionsUrl, getTelHref } from '../utils/menuLogic';

export function MobileBottomBar() {
  const telHref = getTelHref(stallConfig.phone);
  const directionsUrl = getGoogleMapsDirectionsUrl(
    stallConfig.latitude,
    stallConfig.longitude,
  );

  return (
    <nav
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#0E0D0B]/95 backdrop-blur-md border-t border-[#F7F3E9]/12"
    >
      <div
        className={`grid ${stallConfig.callEnabled ? 'grid-cols-3' : 'grid-cols-2'} h-full max-w-lg mx-auto divide-x divide-[#F7F3E9]/10`}
      >
        <a
          href="#menu"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#D4E426] hover:bg-[#F7F3E9]/[0.04] transition-colors whitespace-nowrap"
        >
          <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Menu</span>
        </a>

        {stallConfig.callEnabled && (
          <a
            href={telHref}
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F7F3E9] hover:text-[#D4E426] hover:bg-[#F7F3E9]/[0.04] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0 text-[#D4E426]" aria-hidden="true" />
            <span>Call</span>
          </a>
        )}

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F7F3E9] hover:text-[#D4E426] hover:bg-[#F7F3E9]/[0.04] transition-colors whitespace-nowrap"
        >
          <Navigation className="w-4 h-4 shrink-0 text-[#D4E426]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
