import { Instagram, Navigation, Phone } from 'lucide-react';
import { stallConfig } from '../config/stallConfig';
import {
  getGoogleMapsDirectionsUrl,
  getTelHref,
  hasConfiguredInstagram,
} from '../utils/menuLogic';
import { RevealSection } from './RevealSection';

export function ContactSection() {
  const telHref = getTelHref(stallConfig.phone);
  const directionsUrl = getGoogleMapsDirectionsUrl(
    stallConfig.latitude,
    stallConfig.longitude,
  );
  const showInstagram = hasConfiguredInstagram(stallConfig.instagramUrl);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 border-t border-[#F7F3E9]/[0.07]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="rounded-3xl bg-[#171512] border border-[#F7F3E9]/[0.08] p-7 sm:p-10 md:p-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
            <p className="text-sm font-medium text-[#D4E426]">
              Get in touch
            </p>

            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F3E9]"
            >
              {stallConfig.name}
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#B8B0A2]">
              {stallConfig.businessType}
            </p>

            <div className="mt-6">
              {stallConfig.callEnabled ? (
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2.5 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#F7F3E9] hover:text-[#D4E426] transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426] rounded-lg px-2 py-1"
                >
                  <Phone className="w-6 h-6 text-[#D4E426]" aria-hidden="true" />
                  <span>{stallConfig.phoneDisplay}</span>
                </a>
              ) : (
                <p className="inline-flex items-center justify-center gap-2.5 text-2xl sm:text-3xl font-display font-bold tracking-tight text-[#F7F3E9]/80 tabular-nums px-2 py-1">
                  <Phone className="w-6 h-6 text-[#D4E426]/80" aria-hidden="true" />
                  <span>{stallConfig.phoneDisplay}</span>
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              {stallConfig.callEnabled && (
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#0E0D0B] bg-[#D4E426] hover:bg-[#E3F145] rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171512] focus-visible:ring-[#D4E426]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              )}

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171512] focus-visible:ring-[#D4E426] ${
                  stallConfig.callEnabled
                    ? 'text-[#F7F3E9] bg-[#221F1A] hover:bg-[#2C2821] border border-[#F7F3E9]/14'
                    : 'text-[#0E0D0B] bg-[#D4E426] hover:bg-[#E3F145] shadow-[0_8px_28px_rgba(212,228,38,0.18)]'
                }`}
              >
                <Navigation
                  className={`w-4 h-4 ${stallConfig.callEnabled ? 'text-[#D4E426]' : ''}`}
                  aria-hidden="true"
                />
                <span>Get Directions</span>
              </a>

              {showInstagram && (
                <a
                  href={stallConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Classic Momo's Corner on Instagram"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#F7F3E9] bg-[#221F1A] hover:bg-[#2C2821] border border-[#F7F3E9]/14 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171512] focus-visible:ring-[#D4E426]"
                >
                  <Instagram className="w-4 h-4 text-[#D4E426]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
